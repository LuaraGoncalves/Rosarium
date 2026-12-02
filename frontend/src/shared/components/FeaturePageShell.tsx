import { LucideIcon, ArrowLeft } from 'lucide-react';
import { ReactNode } from 'react';

type FeaturePageHeaderProps = {
  title: string;
  subtitle?: string;
  icon: LucideIcon;
  backLabel?: string;
  onBack: () => void;
  maxWidthClassName?: string;
};

type FeatureIntroCardProps = {
  imageSrc: string;
  imageAlt: string;
  title?: string;
  children: ReactNode;
  maxWidthClassName?: string;
  compact?: boolean;
};

export function FeaturePageHeader({
  title,
  subtitle,
  icon: Icon,
  backLabel = 'Voltar',
  onBack,
  maxWidthClassName = 'max-w-5xl',
}: FeaturePageHeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/15 bg-[rgba(24,12,7,.86)] py-3 text-white shadow-lg shadow-black/10 backdrop-blur-md md:py-4">
      <div
        className={`mx-auto flex items-center gap-3 px-4 pr-40 sm:gap-4 sm:pr-44${maxWidthClassName}`}
      >
        <button
          type="button"
          onClick={onBack}
          aria-label={backLabel}
          title={backLabel}
          className="group flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-full border border-white/25 text-white/80 transition-colors hover:border-gold hover:bg-white/5 hover:text-gold-soft"
        >
          <ArrowLeft
            className="h-5 w-5 transition-transform group-hover:-translate-x-0.5"
            aria-hidden="true"
          />
        </button>

        <span
          className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-deep/15 text-gold ring-1 ring-gold/20 sm:flex"
          aria-hidden="true"
        >
          <Icon className="h-5 w-5 stroke-[1.5]" />
        </span>
        <div className="min-w-0">
          <h1 className="truncate font-liturgical text-xl leading-tight text-white md:text-2xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-0.5 hidden truncate text-sm text-white/60 sm:block">{subtitle}</p>
          )}
        </div>
      </div>
    </header>
  );
}

export function FeatureIntroCard({
  imageSrc,
  imageAlt,
  title,
  children,
  maxWidthClassName = 'max-w-5xl',
  compact = false,
}: FeatureIntroCardProps) {
  return (
    <section
      className={`mx-auto px-4 ${compact ? 'pt-4 md:pt-5' : 'pt-8 md:pt-10'} ${maxWidthClassName}`}
    >
      <div
        className={`overflow-hidden border border-church-border/60 bg-church-bg-secondary shadow-xl shadow-black/15 ${
          compact ? 'rounded-[1.35rem]' : 'rounded-[1.75rem]'
        }`}
      >
        <div
          className={`grid ${
            compact ? 'md:grid-cols-[0.88fr_1.12fr]' : 'md:grid-cols-[0.92fr_1.08fr]'
          }`}
        >
          <div
            className={`relative overflow-hidden bg-church-bg-tertiary ${compact ? '' : 'min-h-56'}`}
            style={compact ? { height: 'clamp(19rem, 30vw, 24rem)' } : undefined}
          >
            <img
              src={imageSrc}
              alt={imageAlt}
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:via-transparent md:to-church-bg-secondary/55" />
          </div>
          <div className={`flex flex-col justify-center ${compact ? 'p-4 md:p-5' : 'p-6 md:p-8'}`}>
            {title && (
              <h2
                className={`font-liturgical text-church-accent ${
                  compact ? 'mb-3 text-2xl' : 'mb-4 text-2xl md:text-3xl'
                }`}
              >
                {title}
              </h2>
            )}
            <div
              className={`${compact ? 'space-y-3' : 'space-y-4'} leading-relaxed text-church-text-secondary`}
            >
              {children}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
