"use client";

import Image from "next/image";

interface PdfViewerProps {
  src: string;
  previewSrc: string;
}

export default function PdfViewer({ src, previewSrc }: PdfViewerProps) {
  return (
    <div>
      <div className="mx-auto w-full max-w-4xl overflow-hidden rounded-lg ring-1 ring-black/10 dark:ring-white/10 bg-white">
        <Image
          src={previewSrc}
          alt="Full-page preview of Jake Gannon's resume"
          width={1700}
          height={2200}
          priority
          className="h-auto w-full"
        />
      </div>
      <div className="mt-2 flex justify-center gap-4 text-xs text-muted-foreground">
        <a href={src} target="_blank" rel="noopener" className="hover:underline">
          Open in new tab
        </a>
        <a href={src} download className="hover:underline">
          Download
        </a>
        <button onClick={() => window.print()} className="hover:underline">
          Print
        </button>
      </div>
    </div>
  );
}
