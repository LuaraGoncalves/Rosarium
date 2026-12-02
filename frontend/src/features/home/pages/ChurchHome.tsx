import { Link } from 'react-router';
import {
  Book,
  Cross,
  Heart,
  Clock,
  Users,
  Church,
  Sparkles,
  CalendarDays,
  ArrowUpRight,
} from 'lucide-react';
import { PrayerMusicPlayer } from '../../../shared/components/PrayerMusicPlayer';
import { useLiturgia } from '../../liturgia/hooks/useLiturgia';
import { useSanto } from '../../santos/hooks/useSanto';

const prayerPaths = [
  {
    title: 'Santo Rosário',
    path: '/rosario',
    description: 'Medite os mistérios com Maria.',
    icon: Cross,
    image:
      'https://images.unsplash.com/photo-1624147210060-4c159a6c70d9?w=240&fit=crop&auto=format',
  },
  {
    title: 'Liturgia Diária',
    path: '/liturgia/hoje',
    description: 'Leia o Evangelho de hoje.',
    icon: Book,
    image: '/images/rosarium-church.jpg',
  },
  {
    title: 'Novenas',
    path: '/novenas',
    description: 'Reze por uma intenção durante nove dias.',
    icon: Heart,
    image: 'https://images.unsplash.com/photo-1559536454-5a69386e8075?w=240&fit=crop&auto=format',
  },
];

const resources = [
  { title: 'Orações', description: 'Orações tradicionais da Igreja', path: '/oracoes', icon: Book },
  { title: 'Breviário', description: 'Liturgia das Horas', path: '/breviario', icon: Clock },
  {
    title: 'Calendário e festas litúrgicas',
    description: 'Tempos e solenidades do ano',
    path: '/liturgia',
    icon: Church,
  },
  { title: 'Santos', description: 'Vidas que inspiram a fé', path: '/santos', icon: Users },
  {
    title: 'Curiosidades',
    description: 'Histórias e tradições católicas',
    path: '/curiosidades',
    icon: Sparkles,
  },
];

const weekdayMystery = [
  'Mistérios Gloriosos',
  'Mistérios Gozosos',
  'Mistérios Dolorosos',
  'Mistérios Gloriosos',
  'Mistérios Luminosos',
  'Mistérios Dolorosos',
  'Mistérios Gozosos',
];

function formatToday(date: Date) {
  const text = new Intl.DateTimeFormat('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(date);
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function DaySkeleton() {
  return (
    <span className="mt-3 block space-y-2" aria-hidden="true">
      <span className="rosarium-skeleton h-6 w-11/12" />
      <span className="rosarium-skeleton h-6 w-2/3" />
    </span>
  );
}

export function ChurchHome() {
  const today = new Date();
  const { data: liturgia, loading: liturgiaLoading, error: liturgiaError } = useLiturgia();
  const { santo: santoDoDia, loading: santoLoading, error: santoError } = useSanto('hoje');
  const refrao = liturgia?.salmo?.refrao?.trim();
  const nomeSanto = santoDoDia?.nome?.trim();
  const misterioDoDia = weekdayMystery[today.getDay()];

  return (
    <div className="rosarium-home relative min-h-screen overflow-hidden bg-transparent text-church-text font-sans">
      <img
        src="/images/rosarium-church.jpg"
        alt=""
        aria-hidden="true"
        className="site-background-image fixed inset-0 z-[-2] h-full w-full object-cover object-center"
      />
      <div className="fixed inset-0 z-[-1] bg-[rgba(34,18,11,.32)]" aria-hidden="true" />

      {/* Identidade da página */}
      <header className="absolute inset-x-0 top-0 z-50 bg-transparent">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4 pr-44 sm:px-6 md:py-5">
          <Link
            to="/"
            className="flex items-center gap-1 rounded-md text-[color:var(--home-gold)] transition-colors hover:text-white"
            aria-label="Rosarium, página inicial"
          >
            <Cross className="h-[18px] w-[18px] stroke-[1.5] drop-shadow-md" aria-hidden="true" />
            <span className="font-liturgical text-sm font-semibold tracking-wide text-white drop-shadow-md md:text-base">
              Rosarium
            </span>
          </Link>
        </div>
      </header>

      <main>
        <section className="relative isolate flex min-h-[clamp(30rem,66vh,44rem)] items-end overflow-hidden bg-[#2d180f]/20">
          <img
            src="/images/rosarium-church.jpg"
            alt="Interior de uma igreja com vitrais e altar"
            className="site-background-image absolute inset-0 -z-20 h-full w-full object-cover object-center"
          />
          <div className="site-background-image absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(30,15,9,.78)_0%,rgba(30,15,9,.32)_42%,transparent_75%)]" />
          <div className="site-background-image absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(30,15,9,.82)_0%,transparent_60%)]" />
          <div className="mx-auto w-full max-w-6xl px-5 pb-16 pt-28 sm:px-6 md:pb-20">
            <div className="max-w-xl animate-in fade-in slide-in-from-bottom-3 text-white duration-1000">
              <p className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--home-gold)]">
                <span className="h-px w-8 bg-current" aria-hidden="true" />
                {formatToday(today)}
              </p>
              <h1 className="font-liturgical text-5xl leading-[.95] text-white drop-shadow-lg sm:text-6xl md:text-7xl">
                Rosarium
              </h1>
              <p className="mt-5 max-w-md font-serif text-xl italic leading-snug text-white/90 sm:text-2xl">
                Um lugar de silêncio para rezar, meditar e caminhar com a Igreja a cada dia.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  to="/rosario"
                  className="home-cta group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold"
                >
                  Rezar o terço de hoje
                  <ArrowUpRight className="home-arrow size-4" aria-hidden="true" />
                </Link>
                <p className="text-sm text-white/75">
                  Hoje rezamos os <span className="font-semibold text-white">{misterioDoDia}</span>
                </p>
              </div>
            </div>
          </div>
        </section>

        <nav
          aria-label="Caminhos de oração"
          className="relative mx-auto -mt-8 grid max-w-6xl gap-3 px-4 sm:grid-cols-3 sm:px-6"
        >
          {prayerPaths.map(({ title, path, description, image, icon: Icon }) => (
            <Link
              key={path}
              to={path}
              className="prayer-path group flex items-center gap-4 rounded-xl p-4 sm:flex-col sm:gap-3 sm:px-5 sm:py-7 sm:text-center"
            >
              <span className="relative grid size-16 shrink-0 place-items-center overflow-hidden rounded-full border border-current ring-4 ring-[color:var(--home-gold)]/30 sm:size-20">
                <Icon aria-hidden="true" className="size-6" />
                <img
                  src={image}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 size-full object-cover"
                  onError={(event) => {
                    event.currentTarget.hidden = true;
                  }}
                />
              </span>
              <span className="min-w-0">
                <span className="block font-liturgical text-lg font-semibold">{title}</span>
                <span className="mt-1 block text-sm opacity-85">{description}</span>
              </span>
            </Link>
          ))}
        </nav>

        <section
          aria-labelledby="today-heading"
          className="relative mt-8 bg-black/85 py-10 text-white sm:py-14"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-6 flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-full border border-[color:var(--home-gold)]/40 text-[color:var(--home-gold)]">
                <CalendarDays className="h-[18px] w-[18px]" aria-hidden="true" />
              </span>
              <h2 id="today-heading" className="font-liturgical text-2xl text-white md:text-3xl">
                Hoje no Rosarium
              </h2>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <Link
                to="/liturgia/hoje"
                aria-busy={liturgiaLoading}
                className="home-day group flex flex-col animate-in fade-in slide-in-from-bottom-2 rounded-xl p-5 text-left duration-700 sm:p-6"
              >
                <span className="flex items-start justify-between gap-4">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[color:var(--home-gold)]">
                    Liturgia diária
                  </span>
                  <ArrowUpRight
                    className="home-arrow h-5 w-5 shrink-0 text-[color:var(--home-gold)]"
                    aria-hidden="true"
                  />
                </span>
                {liturgiaLoading ? (
                  <>
                    <span className="sr-only">Carregando a liturgia…</span>
                    <DaySkeleton />
                  </>
                ) : (
                  <span className="mt-2 block font-serif text-2xl italic leading-relaxed text-current">
                    {liturgiaError || !refrao
                      ? 'O refrão do salmo está indisponível no momento.'
                      : `“${refrao}”`}
                  </span>
                )}
                {!liturgiaLoading && !liturgiaError && refrao && (
                  <span className="mt-2 block text-sm leading-relaxed opacity-80">
                    Refrão do salmo
                    {liturgia?.salmo?.referencia ? ` · ${liturgia.salmo.referencia}` : ''}
                  </span>
                )}
                <span className="mt-auto pt-4 text-sm font-semibold text-[color:var(--home-gold)] group-hover:underline">
                  Ler a liturgia completa
                </span>
              </Link>

              <Link
                to="/santos/hoje"
                aria-busy={santoLoading}
                className="home-day group flex flex-col animate-in fade-in slide-in-from-bottom-2 rounded-xl p-5 text-left duration-700 sm:p-6"
              >
                <span className="flex items-start justify-between gap-4">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[color:var(--home-gold)]">
                    Santo do dia
                  </span>
                  <ArrowUpRight
                    className="home-arrow h-5 w-5 shrink-0 text-[color:var(--home-gold)]"
                    aria-hidden="true"
                  />
                </span>
                {santoLoading ? (
                  <>
                    <span className="sr-only">Carregando o santo…</span>
                    <DaySkeleton />
                  </>
                ) : (
                  <span className="mt-2 block font-liturgical text-xl text-current">
                    {santoError || !nomeSanto
                      ? 'O santo do dia está indisponível no momento.'
                      : nomeSanto}
                  </span>
                )}
                {!santoLoading && !santoError && nomeSanto && santoDoDia?.diaFesta && (
                  <span className="mt-2 block text-sm leading-relaxed opacity-80">
                    {santoDoDia.diaFesta}
                  </span>
                )}
                <span className="mt-auto pt-4 text-sm font-semibold text-[color:var(--home-gold)] group-hover:underline">
                  Conhecer sua história
                </span>
              </Link>
            </div>

            <div
              aria-label="Som para oração"
              role="region"
              className="home-sound mt-4 flex items-center gap-4 rounded-xl px-5 py-4"
            >
              <PrayerMusicPlayer />
              <div>
                <p className="mb-0.5 text-base font-semibold text-current">Som para oração</p>
                <p className="max-w-xl text-sm leading-relaxed text-current opacity-85 sm:text-base">
                  Toque uma música contemplativa enquanto você reza ou permanece em silêncio.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="explore-heading" className="home-explore relative py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-8 max-w-2xl">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] opacity-70">
                Para aprofundar
              </p>
              <h2
                id="explore-heading"
                className="font-liturgical text-2xl text-current md:text-3xl"
              >
                Explore o Rosarium
              </h2>
            </div>
            <ul className="grid gap-x-10 sm:grid-cols-2">
              {resources.map(({ title, description, path, icon: Icon }) => (
                <li key={path}>
                  <Link
                    to={path}
                    className="home-resource group flex items-center gap-4 border-t py-4"
                  >
                    <span className="home-resource-icon grid size-10 shrink-0 place-items-center rounded-full">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="grow">
                      <span className="block font-liturgical">{title}</span>
                      <span className="block text-sm opacity-70">{description}</span>
                    </span>
                    <ArrowUpRight className="home-arrow size-4 shrink-0" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          aria-label="Citação"
          className="relative overflow-hidden bg-[rgba(20,10,6,.45)] py-16 sm:py-24"
        >
          <figure className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6">
            <div className="rosarium-ornament mx-auto mb-6 max-w-xs" aria-hidden="true">
              <Cross className="h-5 w-5 opacity-90" />
            </div>
            <blockquote className="font-serif text-2xl italic leading-snug text-[color:var(--home-gold)] drop-shadow-md md:text-3xl">
              “A oração é a elevação da alma a Deus ou o pedido a Deus dos bens convenientes.”
            </blockquote>
            <figcaption className="mt-5 text-sm font-medium uppercase tracking-[0.2em] text-white/75">
              — Santa Teresinha do Menino Jesus
            </figcaption>
          </figure>
        </section>
      </main>

      <footer className="relative bg-black/85 py-10">
        <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center justify-center gap-3 px-4 sm:px-6">
          <div className="rosarium-ornament w-40 text-[color:var(--home-gold)]" aria-hidden="true">
            <Cross className="h-4 w-4 stroke-[1.5]" />
          </div>
          <p className="font-serif text-base italic text-white/85">“Orai sem cessar”</p>
          <p className="text-xs tracking-[0.18em] text-white/60">
            © {today.getFullYear()} ROSARIUM
          </p>
        </div>
      </footer>
    </div>
  );
}
