import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Private Analytics — Samritha S",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-[#020B18] text-[#EAE9DF]">
      {children}
    </div>
  );
}
