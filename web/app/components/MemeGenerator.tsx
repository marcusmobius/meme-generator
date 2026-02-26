"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { saveMeme } from "@/app/lib/galleryStorage";

const MAX_DIM = 800;
const TEXT_PADDING = 16;
const STROKE_WIDTH = 3;

function scaleDimensions(
  width: number,
  height: number
): { width: number; height: number } {
  if (width <= MAX_DIM && height <= MAX_DIM) return { width, height };
  const ratio = Math.min(MAX_DIM / width, MAX_DIM / height);
  return {
    width: Math.round(width * ratio),
    height: Math.round(height * ratio),
  };
}

type MemeGeneratorProps = {
  showSaveToGallery?: boolean;
};

export default function MemeGenerator({ showSaveToGallery = true }: MemeGeneratorProps) {
  const router = useRouter();
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [topText, setTopText] = useState("");
  const [bottomText, setBottomText] = useState("");
  const [fontSize, setFontSize] = useState(48);
  const [textColor, setTextColor] = useState("#ffffff");
  const [hasImage, setHasImage] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    const img = imageRef.current;
    if (!canvas || !img || !hasImage) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const natW = img.naturalWidth;
    const natH = img.naturalHeight;
    const { width, height } = scaleDimensions(natW, natH);

    canvas.width = width;
    canvas.height = height;
    ctx.drawImage(img, 0, 0, width, height);

    const trimmedTop = topText.trim();
    const trimmedBottom = bottomText.trim();

    ctx.font = `${fontSize}px sans-serif`;
    ctx.textAlign = "center";
    ctx.strokeStyle = "black";
    ctx.lineWidth = STROKE_WIDTH;
    ctx.fillStyle = textColor;
    const centerX = width / 2;

    if (trimmedTop) {
      ctx.textBaseline = "top";
      const y = TEXT_PADDING;
      ctx.strokeText(trimmedTop, centerX, y);
      ctx.fillText(trimmedTop, centerX, y);
    }
    if (trimmedBottom) {
      ctx.textBaseline = "bottom";
      const y = height - TEXT_PADDING;
      ctx.strokeText(trimmedBottom, centerX, y);
      ctx.fillText(trimmedBottom, centerX, y);
    }
  }, [hasImage, topText, bottomText, fontSize, textColor]);

  useEffect(() => {
    draw();
  }, [draw]);

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const prev = imageUrl;
    const url = URL.createObjectURL(file);
    setImageUrl(url);
    setHasImage(false);
    const img = new Image();
    img.onload = () => {
      imageRef.current = img;
      setHasImage(true);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      setImageUrl(null);
      setHasImage(false);
    };
    img.src = url;
    if (prev) URL.revokeObjectURL(prev);
  };

  const onDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas || !hasImage) return;
    const dataUrl = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = "meme.png";
    a.click();
  };

  const onSaveToGallery = () => {
    const canvas = canvasRef.current;
    if (!canvas || !hasImage) return;
    const dataUrl = canvas.toDataURL("image/png");
    saveMeme({ dataUrl, topText, bottomText });
    router.push("/gallery");
  };

  return (
    <div className="mx-auto max-w-[900px] px-6 py-6">
      <h1 className="mb-5 text-2xl font-semibold text-[#eee]">
        Meme Generator
      </h1>

      <div className="mb-5 flex flex-wrap items-end gap-4 rounded-lg border border-[#444] bg-[#2d2d2d] p-4">
        <div className="flex flex-col gap-1">
          <label
            htmlFor="imageInput"
            className="text-sm font-medium text-[#aaa]"
          >
            Image template
          </label>
          <input
            type="file"
            id="imageInput"
            accept="image/*"
            aria-label="Choose an image file"
            className="text-sm text-[#9fb5d1] file:mr-2 file:rounded file:border-0 file:bg-[#4a9eff] file:px-3 file:py-1 file:text-white file:hover:opacity-90"
            onChange={onFileChange}
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="topText" className="text-sm font-medium text-[#aaa]">
            Top text
          </label>
          <input
            type="text"
            id="topText"
            placeholder="Top text"
            aria-label="Top meme text"
            value={topText}
            onChange={(e) => setTopText(e.target.value)}
            className="min-w-[180px] rounded-md border border-[#444] bg-[#1a1a1a] px-3 py-2 text-[#9fb5d1] placeholder:text-[#6b7d94] focus:border-[#4a9eff] focus:outline-none"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="bottomText" className="text-sm font-medium text-[#aaa]">
            Bottom text
          </label>
          <input
            type="text"
            id="bottomText"
            placeholder="Bottom text"
            aria-label="Bottom meme text"
            value={bottomText}
            onChange={(e) => setBottomText(e.target.value)}
            className="min-w-[180px] rounded-md border border-[#444] bg-[#1a1a1a] px-3 py-2 text-[#9fb5d1] placeholder:text-[#6b7d94] focus:border-[#4a9eff] focus:outline-none"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="fontSize" className="text-sm font-medium text-[#aaa]">
            Text size
          </label>
          <div className="flex items-center gap-2">
            <input
              type="range"
              id="fontSize"
              min={12}
              max={120}
              value={fontSize}
              aria-label="Text font size"
              className="h-1.5 w-[140px] accent-[#4a9eff]"
              onChange={(e) => setFontSize(Number(e.target.value))}
            />
            <span className="text-sm text-[#aaa]">{fontSize}px</span>
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="textColor" className="text-sm font-medium text-[#aaa]">
            Text color
          </label>
          <input
            type="color"
            id="textColor"
            value={textColor}
            aria-label="Meme text color"
            className="h-9 w-12 cursor-pointer rounded-md border border-[#444] bg-[#1a1a1a] p-0.5"
            onChange={(e) => setTextColor(e.target.value)}
          />
        </div>
      </div>

      <div className="mb-4 inline-block overflow-hidden rounded-lg border border-[#444] bg-[#111]">
        {hasImage ? (
          <canvas
            ref={canvasRef}
            aria-label="Meme preview"
            className="block max-w-full h-auto"
          />
        ) : (
          <div className="px-10 py-14 text-center text-base text-[#666]">
            Choose an image to get started
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={onDownload}
          disabled={!hasImage}
          aria-label="Download meme as PNG"
          className="rounded-md bg-[#4a9eff] px-5 py-2.5 font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Download meme
        </button>
        {showSaveToGallery && (
          <button
            type="button"
            onClick={onSaveToGallery}
            disabled={!hasImage}
            aria-label="Save to gallery"
            className="rounded-md border border-[#4a9eff] bg-transparent px-5 py-2.5 font-semibold text-[#4a9eff] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Save to gallery
          </button>
        )}
      </div>
    </div>
  );
}
