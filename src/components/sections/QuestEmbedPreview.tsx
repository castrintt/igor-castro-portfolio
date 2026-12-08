'use client';

import { Compass, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { isSafeHttpsUrl } from '@/lib/url';
import type { ProjectDomain } from '@/types/portfolio';

export interface QuestEmbedPreviewProps {
  title: string;
  domain: ProjectDomain;
  company: string;
  previewImage?: string;
  externalUrl?: string;
  unavailableLabel: string;
  visitSiteLabel: string;
  className?: string;
}

export function QuestEmbedPreview({
  title,
  domain,
  company,
  previewImage,
  externalUrl,
  unavailableLabel,
  visitSiteLabel,
  className = '',
}: QuestEmbedPreviewProps) {
  const [failedImageSrc, setFailedImageSrc] = useState<string | null>(null);

  const hasValidImage =
    Boolean(previewImage) && failedImageSrc !== previewImage;
  const safeUrl = isSafeHttpsUrl(externalUrl) ? externalUrl : null;
  const hostname = safeUrl ? new URL(safeUrl).hostname : null;

  return (
    <div
      className={`overflow-hidden rounded-md border border-outline-variant bg-surface-container ${className}`.trim()}
    >
      {hasValidImage && previewImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={previewImage}
          alt={title}
          loading="lazy"
          decoding="async"
          onError={() => setFailedImageSrc(previewImage)}
          className="aspect-video w-full object-cover object-top"
        />
      ) : (
        <div
          data-testid="quest-preview-fallback"
          className="relative flex aspect-video w-full flex-col justify-between overflow-hidden bg-surface-container-low p-5 sm:p-6"
        >
          {/* Cartographic grid & compass watermark */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full text-primary/10"
            viewBox="0 0 400 225"
            preserveAspectRatio="none"
            fill="none"
          >
            <path
              d="M0 45H400M0 90H400M0 135H400M0 180H400M80 0V225M160 0V225M240 0V225M320 0V225"
              stroke="currentColor"
              strokeWidth="0.75"
              strokeDasharray="4 4"
            />
            <circle
              cx="320"
              cy="112.5"
              r="64"
              stroke="currentColor"
              strokeWidth="1"
            />
            <circle
              cx="320"
              cy="112.5"
              r="42"
              stroke="currentColor"
              strokeWidth="0.75"
              strokeDasharray="3 3"
            />
          </svg>

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
              <span className="rounded border border-outline-variant bg-surface-container px-2 py-0.5 text-primary">
                {domain}
              </span>
              <span className="text-on-surface-variant">{company}</span>
            </div>
            <Compass
              aria-hidden="true"
              className="h-5 w-5 shrink-0 text-primary/60"
            />
          </div>

          <div className="relative z-10 space-y-2">
            <p className="font-display text-base font-semibold text-primary sm:text-lg">
              {title}
            </p>
            <p className="font-mono text-xs text-on-surface-variant">
              {unavailableLabel}
            </p>
          </div>
        </div>
      )}

      {safeUrl && hostname ? (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-outline-variant/70 bg-surface-container-low/90 px-4 py-2.5">
          <span className="font-mono text-xs text-on-surface-variant">
            {hostname}
          </span>
          <a
            href={safeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded border border-primary/50 bg-primary/10 px-3 py-1 font-mono text-xs font-medium text-primary transition-colors duration-200 hover:border-primary hover:bg-primary hover:text-on-primary"
          >
            <span>{visitSiteLabel}</span>
            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>
      ) : null}
    </div>
  );
}
