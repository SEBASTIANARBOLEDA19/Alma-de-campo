import { ArrowRight, Check, Instagram, Mail, MapPin, Plus, Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import { Header } from './components/Header';
import { JamJarArtwork } from './components/JamJarArtwork';
import { ProductModal } from './components/ProductModal';
import { formatCOP, JAM_PRODUCTS, type JamCategory, type JamProduct } from './data/products';

const COVER_IMAGE_PATH = '/assets/aistudio/WhatsApp_Image_2026-12-04_at_10.18.32_PM__1__a18e5bfa.jpeg';
const LOGO_IMAGE_PATH = '/assets/aistudio/WhatsApp_Image_2026-12-04_at_11.51.22_AM_4cc3faad.jpeg';
const INSTAGRAM_URL = 'https://www.instagram.com/almadecampom.a?dmpr=eDVpcWdwcTUyeHZ3&utm_source=qr';

const TEAM_MEMBERS = [
  {
    id: 'gerente-general',
    role: 'Gerente General y Administrativa',
    motto: 'Liderando con pasión, gestionando con compromiso.',
    description:
      'Coordina la estrategia, las finanzas y la operación diaria del emprendimiento para que cada proyecto y alianza crezca con orden y cercanía.',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-12-04_at_11.39.17_PM__2__3abc4a48.jpeg',
  },
  {
    id: 'director-produccion',
    role: 'Director de Producción',
    motto: 'Comprometidos con la calidad en cada proceso.',
    description:
      'Supervisa la selección de fruta fresca, el punto exacto de la panela y la cocción artesanal en pequeños lotes para cuidar la textura y el sabor.',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-12-04_at_11.39.17_PM_6d615d7c.jpeg',
  },
  {
    id: 'director-comercial',
    role: 'Director Comercial y de Ventas',
    motto: 'Conectando nuestros productos con el campo y con más personas.',
    description:
      'Lleva nuestras mermeladas a ferias locales, mercados y tiendas aliadas, construyendo puentes directos entre el campo y los hogares.',
    imagePath: '/assets/aistudio/WhatsApp_Image_2026-12-04_at_11.39.17_PM__1__b709b22b.jpeg',
  },
];

const CATEGORY_TABS: { id: JamCategory; label: string }[] = [
  { id: 'todas', label: 'Todas' },
  { id: 'disponibles', label: 'Disponibles' },
  { id: 'desarrollo', label: 'En desarrollo' },
];

const CART_STORAGE_KEY = 'alma_de_campo_cart_v1';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<JamCategory>('todas');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProduct, setActiveProduct] = useState<JamProduct | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [recentAddedId, setRecentAddedId] = useState<string | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved) as Array<{ productId: string; sizeIndex: number; quantity: number }>;
      return parsed
        .map((entry) => {
          const product = JAM_PRODUCTS.find((p) => p.id === entry.productId && !p.inDevelopment);
          if (!product) return null;
          const safeSizeIndex = Math.max(0, Math.min(entry.sizeIndex, product.sizes.length - 1));
          return {
            key: `${product.id}-${safeSizeIndex}`,
            product,
            sizeIndex: safeSizeIndex,
            quantity: Math.max(1, entry.quantity),
          };
        })
        .filter((item): item is CartItem => item !== null);
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      const serializable = cartItems.map((item) => ({
        productId: item.product.id,
        sizeIndex: item.sizeIndex,
        quantity: item.quantity,
      }));
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(serializable));
    } catch {
      // Ignore storage quota errors in restricted frames
    }
  }, [cartItems]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return JAM_PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'todas' ||
        (selectedCategory === 'disponibles' && !product.inDevelopment) ||
        (selectedCategory === 'desarrollo' && Boolean(product.inDevelopment));
      const matchesQuery =
        query === '' ||
        product.name.toLowerCase().includes(query) ||
        product.subtitle.toLowerCase().includes(query) ||
        product.ingredients.some((ing) => ing.toLowerCase().includes(query));
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (product: JamProduct, sizeIndex = 0, quantity = 1) => {
    if (product.inDevelopment) return;
    const key = `${product.id}-${sizeIndex}`;
    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { key, product, sizeIndex, quantity }];
    });
    setRecentAddedId(product.id);
    window.setTimeout(() => {
      setRecentAddedId((current) => (current === product.id ? null : current));
    }, 1200);
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2C1B10]">
      <Header cartCount={totalCartCount} onOpenCart={() => setCartOpen(true)} />

      <main>
        {/* 1. Hero Section: Cover photography with upper-left editorial scrim so the wooden table of jars stays sunlit */}
        <section id="inicio" className="relative overflow-hidden border-b border-[#2C1B10]/10">
          <div className="relative min-h-[560px] sm:min-h-[620px] lg:min-h-[660px] w-full">
            <img
              src={COVER_IMAGE_PATH}
              alt="Finca cafetera y mesa de madera con frascos de mermeladas Alma de Campo rodeados de banano, café, mango, jengibre, piña y romero"
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#1A1009]/80 via-[#1A1009]/45 to-transparent"
              aria-hidden="true"
            />

            <div className="relative mx-auto flex min-h-[560px] sm:min-h-[620px] lg:min-h-[660px] max-w-6xl flex-col justify-start px-4 pt-10 pb-36 sm:px-6 sm:pt-14 lg:px-8 lg:pt-16">
              {/* Official Brand Seal */}
              <div className="inline-flex w-fit items-center gap-3.5 rounded-2xl bg-[#FAF3E3]/95 p-2 pr-4 shadow-md backdrop-blur-sm">
                <img
                  src={LOGO_IMAGE_PATH}
                  alt="Logotipo oficial de Alma de Campo"
                  referrerPolicy="no-referrer"
                  className="h-14 w-14 rounded-full object-cover sm:h-16 sm:w-16"
                />
                <div className="text-left">
                  <p className="font-display text-base font-semibold leading-tight text-[#4A2511]">
                    Alma de Campo
                  </p>
                  <p className="text-xs font-medium text-[#6E5A4F]">
                    Mermeladas artesanales · Medellín
                  </p>
                </div>
              </div>

              {/* Hero Editorial Copy */}
              <div className="mt-8 max-w-xl">
                <p className="text-xs font-medium tracking-wide text-[#FAF3E3]/95">
                  Endulzadas 100% con panela · Sin azúcar refinada · Pequeños lotes
                </p>
                <h1 className="mt-3 font-display text-[clamp(2.25rem,4.3vw,3.65rem)] font-semibold leading-[1.08] tracking-tight text-white text-balance">
                  Sabores naturales, combinaciones extraordinarias.
                </h1>
                <p className="mt-4 max-w-lg text-base leading-relaxed text-[#FAF3E3]/90">
                  Mermeladas artesanales hechas entre amigos en Antioquia, combinando fruta fresca de cosecha con café de montaña, jengibre y romero de huerta.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#catalogo"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2E5339] px-6 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#22402B] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span>Comprar mermeladas</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#historia"
                    className="inline-flex min-h-[44px] items-center rounded-lg border border-white/45 bg-black/30 px-5 py-3 text-sm font-medium text-white backdrop-blur-sm transition-colors duration-150 hover:bg-black/50 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    Nuestra historia
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Featured Collection / Catálogo de Mermeladas */}
        <section id="catalogo" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="text-xs font-medium text-[#6E5A4F]">
                Tienda en línea · Endulzadas con panela tradicional
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#2C1B10] sm:text-4xl text-balance">
                Nuestras mermeladas artesanales
              </h2>
            </div>

            {/* Search Input */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E5A4F]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar sabor o ingrediente..."
                  aria-label="Buscar mermelada por sabor o ingrediente"
                  className="min-h-[40px] w-full rounded-lg border border-[#2C1B10]/15 bg-white pl-9 pr-3.5 text-sm text-[#2C1B10] placeholder:text-[#6E5A4F]/70 focus:border-[#2E5339] focus:outline-none sm:w-64"
                />
              </div>
            </div>
          </div>

          {/* Interactive Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Filtrar mermeladas por categoría"
            className="mt-6 inline-flex flex-wrap items-center gap-1 rounded-xl bg-[#EFE9DE] p-1"
          >
            {CATEGORY_TABS.map((tab) => {
              const active = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E5339] ${
                    active
                      ? 'bg-white text-[#2C1B10] shadow-xs'
                      : 'text-[#6E5A4F] hover:text-[#2C1B10]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* 3-Column Uniform Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-[#2C1B10]/10 bg-white p-10 text-center">
              <p className="font-display text-lg font-semibold text-[#2C1B10]">
                No encontramos mermeladas con ese criterio
              </p>
              <p className="mt-1 text-sm text-[#6E5A4F]">
                Prueba limpiando el filtro o buscando banano, café, mango, jengibre, piña o romero.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('todas');
                  setSearchQuery('');
                }}
                className="mt-4 rounded-lg border border-[#2C1B10]/15 px-4 py-2 text-xs font-medium text-[#2C1B10] hover:bg-[#FAF7F2]"
              >
                Ver todo el catálogo
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {filteredProducts.map((product) => {
                const defaultSize = product.sizes[0];
                const isJustAdded = recentAddedId === product.id;

                return (
                  <article
                    key={product.id}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-[#2C1B10]/10 bg-white transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
                  >
                    {/* 8:9 Product Media Area */}
                    <button
                      type="button"
                      onClick={() => setActiveProduct(product)}
                      className="relative aspect-[8/9] w-full overflow-hidden bg-[#F4EFE6] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E5339]"
                    >
                      {product.imageUrl ? (
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <JamJarArtwork
                          product={product}
                          className="h-full w-full p-4 transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      )}
                    </button>

                    {/* Card Details */}
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <div className="flex items-center gap-1.5 text-xs text-[#6E5A4F]">
                          <span>{product.categoryLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span>{defaultSize.weight}</span>
                          <span aria-hidden="true">·</span>
                          <span className={product.inDevelopment ? 'font-medium text-[#4A2511]' : ''}>
                            {product.stockLabel}
                          </span>
                        </div>

                        <h3 className="mt-1.5 font-display text-lg font-semibold leading-snug text-[#2C1B10]">
                          <button
                            type="button"
                            onClick={() => setActiveProduct(product)}
                            className="text-left hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E5339]"
                          >
                            {product.name}
                          </button>
                        </h3>

                        <p className="mt-1.5 text-sm leading-relaxed text-[#6E5A4F]">
                          {product.subtitle}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#2C1B10]/10 pt-4">
                        <div>
                          <span className="text-xs text-[#6E5A4F]">Precio</span>
                          <p className="text-base font-semibold tabular-nums text-[#2C1B10]">
                            {formatCOP(defaultSize.price)}
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setActiveProduct(product)}
                            className="min-h-[40px] rounded-lg border border-[#2C1B10]/15 px-3 py-2 text-xs font-medium text-[#2C1B10] transition-colors hover:bg-[#FAF7F2] whitespace-nowrap"
                          >
                            Detalles
                          </button>

                          {product.inDevelopment ? (
                            <button
                              type="button"
                              disabled
                              aria-disabled="true"
                              className="inline-flex min-h-[40px] cursor-not-allowed items-center rounded-lg border border-[#2C1B10]/15 bg-[#EFE9DE] px-3.5 py-2 text-xs font-medium text-[#6E5A4F] whitespace-nowrap"
                            >
                              En desarrollo
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handleAddToCart(product, 0, 1)}
                              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#2E5339] px-3.5 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#22402B] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E5339]"
                            >
                              {isJustAdded ? (
                                <>
                                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>Agregado</span>
                                </>
                              ) : (
                                <>
                                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>Agregar</span>
                                </>
                              )}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* 3. Nuestra Historia, Panela & Craftsmanship */}
        <section
          id="historia"
          className="border-y border-[#2C1B10]/10 bg-[#F4EFE6] py-16 lg:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Official Logo Showcase */}
              <div className="flex flex-col justify-center lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-[#2C1B10]/10 bg-[#FAF3E3] p-4 sm:p-6">
                  <img
                    src={LOGO_IMAGE_PATH}
                    alt="Emblema oficial de Alma de Campo — Mermeladas Artesanales, Sabores naturales, combinaciones extraordinarias"
                    referrerPolicy="no-referrer"
                    className="aspect-square w-full rounded-xl object-contain"
                  />
                </div>
              </div>

              {/* Brand Story & 3 Pillars */}
              <div className="flex flex-col justify-center lg:col-span-7">
                <p className="text-xs font-medium text-[#6E5A4F]">
                  Quiénes somos · De Medellín y el campo antioqueño a tu mesa
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#2C1B10] sm:text-4xl text-balance">
                  El futuro se cosecha desde lo tradicional
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#6E5A4F]">
                  Alma de Campo es un emprendimiento creado entre amigos que sueñan con rescatar lo más auténtico de nuestra tierra. Participamos en ferias locales de Medellín y apoyamos a tiendas aliadas con mermeladas preparadas en pequeños lotes, endulzadas exclusivamente con panela colombiana y sin azúcar refinada.
                </p>

                <div className="mt-5">
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#2C1B10]/15 bg-white px-4 py-2 text-sm font-medium text-[#2C1B10] transition-colors hover:bg-[#FAF7F2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E5339]"
                  >
                    <Instagram className="h-4 w-4 text-[#2E5339]" aria-hidden="true" />
                    <span>Síguenos en Instagram @almadecampom.a</span>
                  </a>
                </div>

                <div className="mt-8 divide-y divide-[#2C1B10]/10 border-y border-[#2C1B10]/10">
                  <div className="py-4">
                    <h3 className="font-display text-base font-semibold text-[#2C1B10]">
                      01. Endulzadas 100% con panela tradicional
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#6E5A4F]">
                      Reemplazamos el azúcar refinada por panela pura, aportando notas acarameladas auténticas y conservando el carácter artesanal de cada frasco.
                    </p>
                  </div>
                  <div className="py-4">
                    <h3 className="font-display text-base font-semibold text-[#2C1B10]">
                      02. Tres combinaciones funcionales de autor
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#6E5A4F]">
                      Banano & Café para energía y antioxidantes, Mango & Jengibre para inmunidad y digestión, y Piña & Romero para hidratación y vitalidad.
                    </p>
                  </div>
                  <div className="py-4">
                    <h3 className="font-display text-base font-semibold text-[#2C1B10]">
                      03. Para tu mesa o para tu negocio
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#6E5A4F]">
                      Llegamos tanto a hogares y familias como a tiendas de barrio, mercados campesinos y cafés que quieren ofrecer un producto natural con propósito.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Equipo detrás de Alma de Campo */}
            <div className="mt-16 border-t border-[#2C1B10]/10 pt-14">
              <div className="max-w-2xl">
                <p className="text-xs font-medium text-[#6E5A4F]">
                  Nuestro equipo · Amigos y apasionados por el campo
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#2C1B10] sm:text-3xl text-balance">
                  Las personas detrás de cada frasco
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6E5A4F] sm:text-base">
                  Cada rol en Alma de Campo une el amor por las raíces campesinas con el cuidado artesanal en la cocina, la administración y el contacto directo con quienes disfrutan nuestras mermeladas.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
                {TEAM_MEMBERS.map((member) => (
                  <article
                    key={member.id}
                    className="flex flex-col overflow-hidden rounded-2xl border border-[#2C1B10]/10 bg-white"
                  >
                    <div className="aspect-[8/9] w-full overflow-hidden bg-[#FAF3E3]">
                      <img
                        src={member.imagePath}
                        alt={`${member.role} — Alma de Campo`}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-center"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <p className="text-xs font-medium text-[#2E5339]">
                          Equipo fundador · Alma de Campo
                        </p>
                        <h4 className="mt-1 font-display text-lg font-semibold leading-snug text-[#2C1B10]">
                          {member.role}
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-[#6E5A4F]">
                          {member.description}
                        </p>
                      </div>
                      <p className="mt-4 border-t border-[#2C1B10]/10 pt-3 font-display text-xs italic text-[#4A2511]">
                        “{member.motto}”
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* 4-Column Ordering & Wholesale Strip below the Story split */}
            <div
              id="proceso"
              className="mt-14 grid grid-cols-1 gap-6 border-t border-[#2C1B10]/10 pt-10 sm:grid-cols-2 lg:grid-cols-4"
            >
              <div>
                <p className="text-xs font-semibold text-[#2E5339]">Paso 1</p>
                <h3 className="mt-1 font-display text-lg font-semibold text-[#2C1B10]">
                  Elige tus sabores
                </h3>
                <p className="mt-1 text-sm text-[#6E5A4F]">
                  Presentación artesanal de 250 g endulzada con panela por $29.000 COP.
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#2E5339]">Paso 2</p>
                <h3 className="mt-1 font-display text-lg font-semibold text-[#2C1B10]">
                  Confirma en tu bolsa
                </h3>
                <p className="mt-1 text-sm text-[#6E5A4F]">
                  Ingresa tus datos de envío y selecciona pago contraentrega o transferencia Nequi / Bancolombia.
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#2E5339]">Paso 3</p>
                <h3 className="mt-1 font-display text-lg font-semibold text-[#2C1B10]">
                  Envío artesanal
                </h3>
                <p className="mt-1 text-sm text-[#6E5A4F]">
                  Empacamos cada frasco con tapa de papel kraft y lazo. Envío gratis desde $70.000 COP.
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#2E5339]">Aliados</p>
                <h3 className="mt-1 font-display text-lg font-semibold text-[#2C1B10]">
                  ¿Tienes una tienda?
                </h3>
                <p className="mt-1 text-sm text-[#6E5A4F]">
                  Impulsa tu negocio con nuestra Caja Aliados de 12 unidades y material de exhibición.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 4. Footer & Contact Section */}
      <footer id="contacto" className="bg-[#2C1B10] text-[#FAF3E3]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-display text-2xl font-semibold text-white">
                Alma de Campo
              </p>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#FAF3E3]/75">
                Mermeladas artesanales hechas entre amigos y endulzadas con panela. Sabores naturales, combinaciones extraordinarias.
              </p>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold tracking-wide text-[#FAF3E3]/70">
                Navegación
              </h3>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <a href="#catalogo" className="hover:underline hover:underline-offset-4">
                    Catálogo de mermeladas
                  </a>
                </li>
                <li>
                  <a href="#historia" className="hover:underline hover:underline-offset-4">
                    Nuestra historia
                  </a>
                </li>
                <li>
                  <a href="#proceso" className="hover:underline hover:underline-offset-4">
                    Cómo comprar
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-xs font-semibold tracking-wide text-[#FAF3E3]/70">
                Conecta con nosotros
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-[#FAF3E3]/90">
                <li className="flex items-center gap-2.5">
                  <Instagram className="h-4 w-4 shrink-0 text-[#E5CFAF]" aria-hidden="true" />
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5CFAF]"
                  >
                    @almadecampom.a
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#E5CFAF]" aria-hidden="true" />
                  <a
                    href="mailto:Almadecampo.artesanales@gmail.com"
                    className="break-all hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5CFAF]"
                  >
                    Almadecampo.artesanales@gmail.com
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 shrink-0 text-[#E5CFAF]" aria-hidden="true" />
                  <span>Medellín, Antioquia · Colombia</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#FAF3E3]/65 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} Alma de Campo. Todos los derechos reservados.</p>
            <p>Mermeladas artesanales endulzadas con panela.</p>
          </div>
        </div>
      </footer>

      {/* Modals & Drawers */}
      <ProductModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
