import { Link } from 'react-router';
import { Cross, Home } from 'lucide-react';

export function NotFound() {
  return (
    <main className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-ink px-6 py-16 text-white">
      <img
        src="/images/rosarium-church.jpg"
        alt=""
        aria-hidden="true"
        className="site-background-image absolute inset-0 -z-20 h-full w-full object-cover object-center"
      />
      <div
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(24,12,7,.7)_0%,rgba(24,12,7,.92)_70%)]"
        aria-hidden="true"
      />

      <div className="max-w-md animate-in fade-in slide-in-from-bottom-2 text-center duration-700">
        <div className="rosarium-ornament mx-auto mb-6 w-48 text-gold" aria-hidden="true">
          <Cross className="h-5 w-5" />
        </div>
        <p className="font-liturgical text-7xl leading-none text-gold-soft sm:text-8xl">404</p>
        <h1 className="mt-5 font-liturgical text-2xl text-white sm:text-3xl">
          Página não encontrada
        </h1>
        <p className="mt-3 font-serif text-lg italic leading-relaxed text-white/75">
          “Buscai e achareis.” O caminho que você procurou não existe, mas a oração continua.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gold px-6 text-sm font-semibold text-ink shadow-lg shadow-black/30 transition-colors hover:bg-gold-soft"
        >
          <Home className="h-4 w-4" aria-hidden="true" />
          Voltar para o início
        </Link>
      </div>
    </main>
  );
}
