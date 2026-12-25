import { useState } from 'react';
import { ASSETS } from '../data/assets';
import type { AssetKey } from '../data/assets';

interface AssetImageProps {
  assetKey: AssetKey;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
  compactPlaceholder?: boolean;
}

export function AssetImage({
  assetKey,
  alt,
  className = '',
  loading = 'lazy',
  fetchPriority = 'auto',
  compactPlaceholder = false,
}: AssetImageProps) {
  const src = ASSETS[assetKey];
  const [failed, setFailed] = useState(!src);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-wheat text-teal border border-teal/15 text-center select-none ${
          compactPlaceholder ? 'p-1.5 leading-tight' : 'p-4'
        } ${className}`}
      >
        {!compactPlaceholder && (
          <span className="text-[11px] font-semibold uppercase tracking-wider opacity-80">
            Placeholder
          </span>
        )}
        <span
          className={`font-mono text-ink/85 break-words ${
            compactPlaceholder
              ? 'text-[8.5px] font-semibold max-w-[90%] leading-[1.15]'
              : 'mt-1 text-xs'
          }`}
        >
          {assetKey}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
