import { NextResponse } from "next/server";

export interface TrackSeed {
  id: string;
  title: string;
  artist: string;
  query: string;
}

interface ItunesResult {
  trackName?: string;
  artistName?: string;
  previewUrl?: string;
  artworkUrl100?: string;
}

// Shuffled order — keeps both Karan Aujla tracks separated.
const TRACK_SEEDS: TrackSeed[] = [
  { id: "t1", title: "I Think They Call This Love", artist: "Matthew Ifield", query: "I Think They Call This Love Matthew Ifield" },
  { id: "t2", title: "Jhol", artist: "Maanu & Annural Khalid", query: "Jhol Maanu Annural Khalid" },
  { id: "t3", title: "For a Reason", artist: "Karan Aujla", query: "For a Reason Karan Aujla" },
  { id: "t4", title: "Until I Found You", artist: "Stephen Sanchez", query: "Until I Found You Stephen Sanchez" },
  { id: "t5", title: "Pal Pal", artist: "AliSoomroMusic", query: "Pal Pal AliSoomroMusic" },
  { id: "t6", title: "Blue (Explicit)", artist: "Rey Mars Camahalan", query: "Blue Rey Mars Camahalan" },
  { id: "t7", title: "Arz Kiya Hai", artist: "Anuv Jain", query: "Arz Kiya Hai Anuv Jain" },
  { id: "t8", title: "Amsham", artist: "Aksomaniac", query: "Amsham Aksomaniac" },
  { id: "t9", title: "Boyfriend", artist: "Karan Aujla", query: "Boyfriend Karan Aujla" },
  { id: "t10", title: "Udi Udi", artist: "Aneesh", query: "Udi Udi Aneesh" },
];

function pickBestMatch(results: ItunesResult[], seed: TrackSeed): ItunesResult | null {
  const withPreview = results.filter((r) => Boolean(r.previewUrl));
  if (withPreview.length === 0) return null;

  const titleLower = seed.title.replace(/\s*\(.*?\)\s*/g, "").toLowerCase();
  const artistTokens = seed.artist
    .toLowerCase()
    .split(/[&,/\s]+/)
    .filter((tok) => tok.length > 2);

  const exactBoth = withPreview.find((r) => {
    const t = (r.trackName || "").toLowerCase();
    const a = (r.artistName || "").toLowerCase();
    return t.includes(titleLower) && artistTokens.some((tok) => a.includes(tok));
  });
  if (exactBoth) return exactBoth;

  const titleMatch = withPreview.find((r) => (r.trackName || "").toLowerCase().includes(titleLower));
  if (titleMatch) return titleMatch;

  const artistMatch = withPreview.find((r) => {
    const a = (r.artistName || "").toLowerCase();
    return artistTokens.some((tok) => a.includes(tok));
  });
  return artistMatch ?? withPreview[0];
}

async function searchItunes(term: string): Promise<ItunesResult[]> {
  const url = `https://itunes.apple.com/search?term=${encodeURIComponent(term)}&media=music&entity=song&limit=5`;
  const res = await fetch(url, { next: { revalidate: 86400 } });
  if (!res.ok) return [];
  const json = (await res.json()) as { results?: ItunesResult[] };
  return Array.isArray(json.results) ? json.results : [];
}

export async function GET() {
  const settled = await Promise.allSettled(
    TRACK_SEEDS.map(async (seed) => {
      let best = pickBestMatch(await searchItunes(seed.query), seed);
      if (!best?.previewUrl && seed.title.toLowerCase() === "amsham") {
        best = pickBestMatch(await searchItunes(seed.title), seed);
      }
      return {
        id: seed.id,
        title: seed.title,
        artist: seed.artist,
        previewUrl: best?.previewUrl ?? null,
        artworkUrl: best?.artworkUrl100 ?? null,
      };
    })
  );

  const tracks = settled.map((result, idx) => {
    if (result.status === "fulfilled") return result.value;
    const seed = TRACK_SEEDS[idx];
    return {
      id: seed.id,
      title: seed.title,
      artist: seed.artist,
      previewUrl: null as string | null,
      artworkUrl: null as string | null,
    };
  });

  return NextResponse.json(
    { tracks },
    {
      headers: {
        "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800",
      },
    }
  );
}
