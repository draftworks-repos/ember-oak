import type { ReactNode } from 'react';
import type { AssetKey } from '../data/assets';
import { AssetImage } from './AssetImage';
import { ChilliDecoration, LeafDecoration } from './Decorations';
import { Reveal } from './Reveal';

interface PageHeroProps {
  lineOneStart: string;
  pillAsset: AssetKey;
  pillAlt: string;
  lineOneEnd?: string;
  lineTwo: string;
  subtitle: string;
  wideAsset: AssetKey;
  wideAlt: string;
  decoration?: 'leaf' | 'chilli';
  cta?: ReactNode;
  children?: ReactNode;
}

export function PageHero({
  lineOneStart,
  pillAsset,
  pillAlt,
  lineOneEnd = '',
  lineTwo,
  subtitle,
  wideAsset,
  wideAlt,
  decoration = 'leaf',
  cta,
  children,
}: PageHeroProps) {
  return (
    <section className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 pt-10 sm:pt-14 pb-10 sm:pb-14">
      <Reveal>
        <div className="text-center max-w-5xl mx-auto">
          <h1 className="heading-hero text-teal">
            <span className="inline-flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-4 gap-y-2">
              <span>{lineOneStart}</span>
              <span className="inline-block w-[74px] h-[42px] sm:w-[116px] sm:h-[62px] lg:w-[138px] lg:h-[74px] rounded-full overflow-hidden align-middle shadow-sm border border-teal/15 shrink-0 -translate-y-0.5">
                <AssetImage
                  assetKey={pillAsset}
                  alt={pillAlt}
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </span>
              {lineOneEnd && <span>{lineOneEnd}</span>}
            </span>
            <span className="block mt-1 sm:mt-2 inline-flex flex-wrap items-center justify-center gap-x-2 sm:gap-x-3">
              {decoration === 'leaf' ? (
                <LeafDecoration className="w-8 h-8 sm:w-12 sm:h-12 shrink-0 -rotate-12" />
              ) : (
                <ChilliDecoration className="w-8 h-8 sm:w-11 sm:h-11 shrink-0 -rotate-12" />
              )}
              <span>{lineTwo}</span>
            </span>
          </h1>

          <p className="mt-5 sm:mt-6 max-w-2xl mx-auto text-sm sm:text-base text-ink/80 leading-relaxed">
            {subtitle}
          </p>

          {cta && <div className="mt-6 flex flex-wrap items-center justify-center gap-3">{cta}</div>}
        </div>
      </Reveal>

      <Reveal delayMs={110} className="mt-8 sm:mt-11">
        <div className="relative rounded-[18px] sm:rounded-[20px] overflow-hidden shadow-md aspect-[16/9] sm:aspect-[21/9] bg-wheat">
          <AssetImage
            assetKey={wideAsset}
            alt={wideAlt}
            loading="eager"
            className="w-full h-full object-cover"
          />
          {children}
        </div>
      </Reveal>
    </section>
  );
}
