import { Menu, ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
}

export function Header({ cartCount, onOpenCart }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#2C1B10]/10 bg-[#FAF7F2]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#inicio"
          className="font-display text-xl font-semibold tracking-tight text-[#2C1B10] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2E5339]"
        >
          Alma de Campo
        </a>

        {/* Zone 2: 4 single-line text navigation links */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#6E5A4F]"
        >
          <a
            href="#catalogo"
            className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#2C1B10] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2E5339]"
          >
            Catálogo
          </a>
          <a
            href="#historia"
            className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#2C1B10] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2E5339]"
          >
            Nuestra Historia
          </a>
          <a
            href="#proceso"
            className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#2C1B10] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2E5339]"
          >
            Cómo Comprar
          </a>
          <a
            href="#contacto"
            className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#2C1B10] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2E5339]"
          >
            Contacto
          </a>
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Abrir bolsa de compras (${cartCount} productos)`}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#2E5339] px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#22402B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E5339]"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Bolsa</span>
            <span className="tabular-nums font-semibold">({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#2C1B10]/15 text-[#2C1B10] md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E5339]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Menú móvil"
          className="border-t border-[#2C1B10]/10 bg-[#FAF7F2] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1 text-sm font-medium text-[#2C1B10]">
            <a
              href="#catalogo"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg px-3 py-2.5 hover:bg-[#2C1B10]/5"
            >
              Catálogo
            </a>
            <a
              href="#historia"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg px-3 py-2.5 hover:bg-[#2C1B10]/5"
            >
              Nuestra Historia
            </a>
            <a
              href="#proceso"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg px-3 py-2.5 hover:bg-[#2C1B10]/5"
            >
              Cómo Comprar
            </a>
            <a
              href="#contacto"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg px-3 py-2.5 hover:bg-[#2C1B10]/5"
            >
              Contacto
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
