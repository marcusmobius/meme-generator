"use client";

import { useCallback, useEffect, useState } from "react";
import {
  getMemes,
  upvoteMeme,
  hasUpvoted,
  type GalleryMeme,
} from "@/app/lib/galleryStorage";

function MemeCard({
  meme,
  onUpvote,
}: {
  meme: GalleryMeme;
  onUpvote: (id: string) => void;
}) {
  const voted = hasUpvoted(meme.id);

  return (
    <article className="overflow-hidden rounded-lg border border-[#444] bg-[#2d2d2d]">
      <div className="relative bg-[#111]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={meme.dataUrl}
          alt={meme.topText || meme.bottomText || "Meme"}
          className="block w-full object-contain"
        />
        {(meme.topText || meme.bottomText) && (
          <div className="absolute inset-0 flex flex-col justify-between p-2 pointer-events-none">
            {meme.topText && (
              <p className="text-center text-sm font-bold text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] line-clamp-2">
                {meme.topText}
              </p>
            )}
            {meme.bottomText && (
              <p className="text-center text-sm font-bold text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] line-clamp-2">
                {meme.bottomText}
              </p>
            )}
          </div>
        )}
      </div>
      <div className="flex items-center justify-between gap-2 p-3">
        <span className="text-sm text-[#aaa]">
          {meme.upvotes} {meme.upvotes === 1 ? "upvote" : "upvotes"}
        </span>
        <button
          type="button"
          onClick={() => onUpvote(meme.id)}
          disabled={voted}
          aria-label={voted ? "Already upvoted" : "Upvote"}
          className="rounded-md bg-[#4a9eff] px-3 py-1.5 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {voted ? "Upvoted" : "Upvote"}
        </button>
      </div>
    </article>
  );
}

export default function GalleryView() {
  const [memes, setMemes] = useState<GalleryMeme[]>([]);

  const loadMemes = useCallback(() => {
    setMemes(getMemes());
  }, []);

  useEffect(() => {
    loadMemes();
  }, [loadMemes]);

  const handleUpvote = useCallback(
    (id: string) => {
      if (upvoteMeme(id)) {
        setMemes(getMemes());
      }
    },
    []
  );

  return (
    <div className="mx-auto max-w-[900px] px-6 py-6">
      <h1 className="mb-5 text-2xl font-semibold text-[#eee]">Gallery</h1>
      {memes.length === 0 ? (
        <div className="rounded-lg border border-[#444] bg-[#2d2d2d] p-10 text-center text-[#aaa]">
          <p className="mb-2">No memes yet.</p>
          <p className="text-sm">
            Create a meme and click &quot;Save to gallery&quot; to see it here.
          </p>
        </div>
      ) : (
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {memes.map((meme) => (
            <li key={meme.id}>
              <MemeCard meme={meme} onUpvote={handleUpvote} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
