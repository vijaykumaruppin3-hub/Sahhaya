
'use client';

import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center text-white">
      <div className="flex items-center gap-4 mb-4">
        <h1 className="text-2xl font-semibold border-r border-white/30 pr-4">404</h1>
        <p className="text-sm">This page could not be found.</p>
      </div>
      <Link href="/" className="text-sm underline hover:text-gray-300 transition-colors">
        back
      </Link>
    </div>
  );
}
