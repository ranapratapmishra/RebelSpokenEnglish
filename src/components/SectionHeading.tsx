import type { ReactNode } from 'react';

interface SectionHeadingProps {
  kicker?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  light?: boolean;
  action?: ReactNode;
}

export function SectionHeading({
  kicker,
  title,
  description,
  align = 'left',
  light = false,
  action,
}: SectionHeadingProps) {
  const isCentered = align === 'center';

  return (
    <div
      className={`flex flex-col gap-4 ${
        isCentered
          ? 'items-center text-center max-w-2xl mx-auto'
          : 'md:flex-row md:items-end md:justify-between'
      }`}
    >
      <div className={isCentered ? '' : 'max-w-2xl'}>
        {kicker && (
          <p
            className={`text-sm font-semibold tracking-tight mb-2 ${
              light ? 'text-[#FFD900]' : 'text-[#C00072]'
            }`}
          >
            {kicker}
          </p>
        )}
        <h2
          className={`text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight ${
            light ? 'text-white' : 'text-[#102D91]'
          }`}
        >
          {title}
        </h2>
        {description && (
          <p
            className={`mt-3 text-base leading-relaxed ${
              light ? 'text-white/85' : 'text-[#4E5568]'
            }`}
          >
            {description}
          </p>
        )}
      </div>
      {action && !isCentered && <div className="shrink-0">{action}</div>}
    </div>
  );
}
