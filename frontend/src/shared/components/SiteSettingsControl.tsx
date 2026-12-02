import { Accessibility, Settings, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useTheme } from '../../app/providers/ThemeProvider';

export function SiteSettingsControl() {
  const [isOpen, setIsOpen] = useState(false);
  const {
    theme,
    setTheme,
    contrast,
    setContrast,
    fontScale,
    setFontScale,
    reduceMotion,
    setReduceMotion,
  } = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        className="flex min-h-11 min-w-11 items-center justify-center rounded-md border border-white/30 bg-black/20 p-2 text-white shadow-sm backdrop-blur transition-colors hover:border-gold hover:bg-black/35 hover:text-gold-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        aria-label={isOpen ? 'Fechar configurações' : 'Abrir configurações'}
        aria-expanded={isOpen}
        aria-controls="site-settings-panel"
      >
        {isOpen ? <X className="h-5 w-5" /> : <Settings className="h-5 w-5" />}
      </button>

      {isOpen && (
        <div
          id="site-settings-panel"
          role="dialog"
          aria-label="Configurações"
          className="absolute right-0 top-14 z-[70] w-64 origin-top-right animate-in fade-in zoom-in-95 slide-in-from-top-1 rounded-xl border border-white/20 bg-[rgba(36,20,13,.96)] p-4 text-white shadow-2xl shadow-black/40 backdrop-blur-xl"
        >
          <div className="mb-3 border-b border-white/15 pb-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold">
              Preferências
            </p>
            <p className="mt-1 font-serif text-lg text-white">Configurações</p>
          </div>

          <div className="space-y-4 text-sm">
            <div>
              <p className="mb-2 font-semibold text-white">Tema</p>
              <div className="grid grid-cols-2 gap-2">
                {(['brown', 'light'] as const).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setTheme(option)}
                    aria-pressed={theme === option}
                    className={`rounded-md border px-2 py-2 text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${theme === option ? 'border-gold bg-gold-deep/25 text-gold-soft' : 'border-white/20 text-white/70 hover:border-white/50'}`}
                  >
                    {option === 'brown' ? 'Contemplativo' : 'Claro'}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 flex items-center gap-2 font-semibold text-white">
                <Accessibility className="h-4 w-4 text-gold" aria-hidden="true" />
                Acessibilidade
              </p>
              <div className="space-y-2">
                <PreferenceSelect
                  label="Contraste"
                  value={contrast}
                  options={[
                    ['normal', 'Normal'],
                    ['high', 'Alto contraste'],
                  ]}
                  onChange={setContrast}
                />
                <PreferenceSelect
                  label="Tamanho do texto"
                  value={fontScale}
                  options={[
                    ['normal', 'Normal'],
                    ['large', 'Grande'],
                    ['x-large', 'Muito grande'],
                  ]}
                  onChange={setFontScale}
                />
              </div>
              <label className="mt-3 flex cursor-pointer items-center justify-between gap-3 text-xs text-white/80">
                <span>Reduzir animações</span>
                <input
                  type="checkbox"
                  checked={reduceMotion}
                  onChange={(event) => setReduceMotion(event.target.checked)}
                  className="h-4 w-4 accent-gold"
                />
              </label>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function PreferenceSelect<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: readonly [T, string][];
  onChange: (value: T) => void;
}) {
  return (
    <label className="flex items-center justify-between gap-3 text-xs text-white/80">
      <span>{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value as T)}
        className="rounded border border-white/20 bg-ink px-2 py-1 text-xs text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
      >
        {options.map(([optionValue, optionLabel]) => (
          <option key={optionValue} value={optionValue}>
            {optionLabel}
          </option>
        ))}
      </select>
    </label>
  );
}
