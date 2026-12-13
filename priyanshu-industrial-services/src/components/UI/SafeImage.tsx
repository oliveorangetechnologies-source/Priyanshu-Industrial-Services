import { useState } from 'react';
import { Shield } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  fallbackLabel?: string;
}

export default function SafeImage({
  src,
  alt,
  className = 'h-full w-full object-cover',
  priority = false,
  fallbackLabel = 'Priyanshu Industrial Services',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="flex h-full w-full flex-col items-center justify-center bg-[#18273C] p-6 text-center text-slate-300"
      >
        <Shield className="h-8 w-8 text-[#F36B21]" aria-hidden="true" />
        <span className="mt-2 font-display text-sm font-semibold text-white">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
