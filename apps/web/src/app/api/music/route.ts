import { NextResponse } from "next/server";

export interface TrackSeed {
  id: string;
  trackId: number;
  title: string;
  artist: string;
}

interface ItunesResult {
  trackId?: number;
  trackName?: string;
  artistName?: string;
  previewUrl?: string;
  artworkUrl100?: string;
}

// Shuffled order — keeps both Karan Aujla tracks separated.
// All trackIds are verified exact matches on the iTunes India store with previews.
// Note: "Blue (Explicit) - Rey Mars Camahalan" is excluded because it has no iTunes preview in any region.
const TRACK_SEEDS: TrackSeed[] = [
  { id: "t1", trackId: 1782052417, title: "I Think They Call This Love", artist: "Matthew Ifield" },
  { id: "t2", trackId: 1748567106, title: "Jhol", artist: "Maanu & Annural Khalid" },
  { id: "t3", trackId: 1829591983, title: "For a Reason", artist: "Karan Aujla" },
  { id: "t4", trackId: 1581702085, title: "Until I Found You", artist: "Stephen Sanchez" },
  { id: "t5", trackId: 1795667819, title: "Pal Pal", artist: "AliSoomroMusic" },
  { id: "t6", trackId: 1831237608, title: "Arz Kiya Hai", artist: "Anuv Jain" },
  { id: "t7", trackId: 1884271156, title: "Amsham", artist: "Aksomaniac" },
  { id: "t8", trackId: 1829591986, title: "Boyfriend", artist: "Karan Aujla" },
  { id: "t9", trackId: 1884523050, title: "Udi Udi", artist: "Aneesh" },
];

export async function GET() {
  const ids = TRACK_SEEDS.map((seed) => seed.trackId).join(",");
  const byId = new Map<number, ItunesResult>();

  try {
    const res = await fetch(`https://itunes.apple.com/lookup?id=${ids}&country=IN`, {
      next: { revalidate: 86400 },
    });
    if (res.ok) {
      const json = (await res.json()) as { results?: ItunesResult[] };
      for (const item of Array.isArray(json.results) ? json.results : []) {
        if (typeof item.trackId === "number") {
          byId.set(item.trackId, item);
        }
      }
    }
  } catch {
    // Return empty array gracefully when offline
  }

  const tracks = TRACK_SEEDS.map((seed) => {
    const match = byId.get(seed.trackId);
    return {
      id: seed.id,
      title: seed.title,
      artist: seed.artist,
      previewUrl: match?.previewUrl ?? null,
      artworkUrl: match?.artworkUrl100 ?? null,
    };
  }).filter((t) => Boolean(t.previewUrl));

  return NextResponse.json(
    { tracks },
    {
      headers: {
        "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800",
      },
    }
  );
}
