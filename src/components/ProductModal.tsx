import { Check, Minus, Plus, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { formatCOP, type JamProduct } from '../data/products';
import { JamJarArtwork } from './JamJarArtwork';

interface ProductModalProps {
  product: JamProduct | null;
  onClose: () => void;
  onAddToCart: (product: JamProduct, sizeIndex: number, quantity: number) => void;
}

export function ProductModal({ product, onClose, onAddToCart }: ProductModalProps) {
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    setSelectedSizeIndex(0);
    setQuantity(1);
    setJustAdded(false);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const selectedSize = product.sizes[selectedSizeIndex] ?? product.sizes[0];

  const handleAdd = () => {
    onAddToCart(product, selectedSizeIndex, quantity);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#2C1B10]/10 bg-[#FAF7F2] shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar detalle del producto"
          className="absolute right-4 top-4 z-10 inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg bg-white/90 text-[#2C1B10] border border-[#2C1B10]/10 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E5339]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 items-stretch">
          {/* Left: Product Artwork / Photo */}
          <div className="relative min-h-[260px] md:min-h-[420px] bg-[#F4EFE6]">
            {product.imageUrl ? (
              <img
                src={product.imageUrl}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            ) : (
              <JamJarArtwork product={product} className="h-full w-full p-6" />
            )}
          </div>

          {/* Right: Contiguous Purchase Module */}
          <div className="flex flex-col justify-between p-6 sm:p-8">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-[#6E5A4F]">
                <span>{product.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{product.stockLabel}</span>
              </div>

              <h2
                id="pdp-title"
                className="mt-2 font-display text-2xl font-semibold leading-tight text-[#2C1B10] text-balance"
              >
                {product.name}
              </h2>

              <p className="mt-2 text-xl font-semibold tabular-nums text-[#2E5339]">
                {formatCOP(selectedSize.price)}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[#6E5A4F]">
                {product.description}
              </p>

              {/* Size Display */}
              <div className="mt-6">
                <p className="text-xs font-semibold text-[#2C1B10]">Presentación disponible</p>
                <div className="mt-2">
                  <div className="inline-flex flex-col items-start rounded-lg border border-[#2E5339] bg-white px-4 py-2.5 text-left">
                    <span className="text-xs font-semibold text-[#2C1B10]">{selectedSize.weight}</span>
                    <span className="text-xs tabular-nums text-[#6E5A4F]">
                      {formatCOP(selectedSize.price)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Ingredients, Benefits & Pairing */}
              <div className="mt-6 space-y-3 border-t border-[#2C1B10]/10 pt-5 text-xs leading-relaxed text-[#6E5A4F]">
                <div>
                  <span className="font-semibold text-[#2C1B10]">Ingredientes: </span>
                  <span>{product.ingredients.join(', ')}.</span>
                </div>
                <div>
                  <span className="font-semibold text-[#2C1B10]">Beneficios naturales: </span>
                  <ul className="mt-1 list-disc space-y-1 pl-4">
                    {product.benefits.map((benefit) => (
                      <li key={benefit}>{benefit}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <span className="font-semibold text-[#2C1B10]">Maridaje sugerido: </span>
                  <span>{product.pairing}</span>
                </div>
              </div>
            </div>

            {/* Quantity & Add CTA (Disabled if in development) */}
            <div className="mt-6 border-t border-[#2C1B10]/10 pt-5">
              {product.inDevelopment ? (
                <div className="rounded-lg border border-[#2C1B10]/15 bg-[#EFE9DE] px-4 py-3 text-center">
                  <p className="text-xs font-semibold text-[#4A2511]">
                    Producto en desarrollo
                  </p>
                  <p className="mt-0.5 text-xs text-[#6E5A4F]">
                    Aún no está disponible para compra. Muy pronto podrás pedirlo en presentación de 250 g.
                  </p>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <div className="inline-flex items-center rounded-lg border border-[#2C1B10]/15 bg-white">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Disminuir cantidad"
                      className="inline-flex min-h-[42px] min-w-[40px] items-center justify-center text-[#2C1B10] hover:bg-[#FAF7F2]"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="min-w-[2.25rem] text-center text-sm font-semibold tabular-nums text-[#2C1B10]">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      aria-label="Aumentar cantidad"
                      className="inline-flex min-h-[42px] min-w-[40px] items-center justify-center text-[#2C1B10] hover:bg-[#FAF7F2]"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleAdd}
                    className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#2E5339] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#22402B] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E5339]"
                  >
                    {justAdded ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>Agregado a tu bolsa</span>
                      </>
                    ) : (
                      <span>Agregar · {formatCOP(selectedSize.price * quantity)}</span>
                    )}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
