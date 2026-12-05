import { ArrowLeft, Check, Copy, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { formatCOP, type JamProduct } from '../data/products';
import { JamJarArtwork } from './JamJarArtwork';

export interface CartItem {
  key: string;
  product: JamProduct;
  sizeIndex: number;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

interface ConfirmedOrder {
  orderNumber: string;
  customerName: string;
  phone: string;
  cityAddress: string;
  paymentMethod: string;
  total: number;
  itemsSummary: string[];
}

const FREE_SHIPPING_THRESHOLD = 70000;
const STANDARD_SHIPPING = 10000;

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [cityAddress, setCityAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'contraentrega' | 'transferencia'>('contraentrega');
  const [notes, setNotes] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(null);
  const [copiedReceipt, setCopiedReceipt] = useState(false);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => {
    const size = item.product.sizes[item.sizeIndex] ?? item.product.sizes[0];
    return sum + size.price * item.quantity;
  }, 0);

  const qualifiesFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0;
  const shippingCost = subtotal === 0 ? 0 : qualifiesFreeShipping ? 0 : STANDARD_SHIPPING;
  const total = subtotal + shippingCost;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  const handleCheckoutSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!customerName.trim() || !phone.trim() || !cityAddress.trim()) {
      setFormError('Por favor completa tu nombre, teléfono y dirección de entrega.');
      return;
    }

    setFormError('');
    const orderNum = `AC-${Math.floor(1000 + Math.random() * 9000)}`;
    const summaryLines = items.map((item) => {
      const size = item.product.sizes[item.sizeIndex] ?? item.product.sizes[0];
      return `${item.quantity}× ${item.product.name} (${size.weight}) — ${formatCOP(size.price * item.quantity)}`;
    });

    setConfirmedOrder({
      orderNumber: orderNum,
      customerName: customerName.trim(),
      phone: phone.trim(),
      cityAddress: cityAddress.trim(),
      paymentMethod:
        paymentMethod === 'contraentrega'
          ? 'Pago contraentrega'
          : 'Transferencia Nequi / Bancolombia',
      total,
      itemsSummary: summaryLines,
    });

    onClearCart();
    setStep('confirmed');
  };

  const handleCopySummary = async () => {
    if (!confirmedOrder) return;
    const text = [
      `Pedido ${confirmedOrder.orderNumber} — Alma de Campo`,
      `Cliente: ${confirmedOrder.customerName}`,
      `Teléfono: ${confirmedOrder.phone}`,
      `Entrega: ${confirmedOrder.cityAddress}`,
      `Pago: ${confirmedOrder.paymentMethod}`,
      '',
      ...confirmedOrder.itemsSummary,
      `Total: ${formatCOP(confirmedOrder.total)}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopiedReceipt(true);
      window.setTimeout(() => setCopiedReceipt(false), 2000);
    } catch {
      setCopiedReceipt(false);
    }
  };

  const handleResetAndClose = () => {
    setStep('bag');
    setConfirmedOrder(null);
    setFormError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Bolsa de compras"
      onClick={handleResetAndClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-[#FAF7F2] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#2C1B10]/10 px-6 py-4">
          <div className="flex items-center gap-2">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('bag')}
                aria-label="Volver a la bolsa"
                className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg text-[#2C1B10] hover:bg-[#2C1B10]/5"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            )}
            <h2 className="font-display text-xl font-semibold text-[#2C1B10]">
              {step === 'bag' && 'Tu Bolsa'}
              {step === 'checkout' && 'Datos de Envío'}
              {step === 'confirmed' && 'Pedido Confirmado'}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Cerrar bolsa"
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-[#6E5A4F] transition-colors hover:bg-[#2C1B10]/5 hover:text-[#2C1B10]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Step 1: Bag Items */}
        {step === 'bag' && (
          <>
            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F4EFE6] text-[#6E5A4F]">
                  <ShoppingBag className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-[#2C1B10]">
                  Tu bolsa está vacía
                </h3>
                <p className="mt-2 max-w-xs text-sm text-[#6E5A4F]">
                  Explora nuestras combinaciones artesanales de fruta fresca, hierbas y café de origen.
                </p>
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="mt-6 rounded-lg bg-[#2E5339] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#22402B]"
                >
                  Ver mermeladas
                </button>
              </div>
            ) : (
              <>
                <div className="border-b border-[#2C1B10]/10 bg-[#F4EFE6] px-6 py-3 text-xs text-[#2C1B10]">
                  {qualifiesFreeShipping ? (
                    <span className="font-medium text-[#2E5339]">
                      Tu pedido incluye envío gratis.
                    </span>
                  ) : (
                    <span>
                      Te faltan{' '}
                      <strong className="tabular-nums font-semibold">
                        {formatCOP(remainingForFreeShipping)}
                      </strong>{' '}
                      para obtener envío gratis.
                    </span>
                  )}
                </div>

                <div className="flex-1 overflow-y-auto px-6 py-4">
                  <ul className="divide-y divide-[#2C1B10]/10">
                    {items.map((item) => {
                      const size = item.product.sizes[item.sizeIndex] ?? item.product.sizes[0];
                      return (
                        <li key={item.key} className="flex gap-4 py-4">
                          <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg border border-[#2C1B10]/10 bg-[#F4EFE6]">
                            {item.product.imageUrl ? (
                              <img
                                src={item.product.imageUrl}
                                alt={item.product.name}
                                referrerPolicy="no-referrer"
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <JamJarArtwork product={item.product} className="h-full w-full p-1" />
                            )}
                          </div>

                          <div className="flex flex-1 flex-col justify-between">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <h3 className="text-sm font-semibold text-[#2C1B10]">
                                  {item.product.name}
                                </h3>
                                <p className="text-xs text-[#6E5A4F]">{size.weight}</p>
                              </div>
                              <button
                                type="button"
                                onClick={() => onRemoveItem(item.key)}
                                aria-label={`Eliminar ${item.product.name}`}
                                className="p-1 text-[#6E5A4F] hover:text-[#2C1B10]"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>

                            <div className="mt-2 flex items-center justify-between">
                              <div className="inline-flex items-center rounded-md border border-[#2C1B10]/15 bg-white">
                                <button
                                  type="button"
                                  onClick={() => onUpdateQuantity(item.key, -1)}
                                  aria-label="Disminuir cantidad"
                                  className="inline-flex h-7 w-7 items-center justify-center text-[#2C1B10] hover:bg-[#FAF7F2]"
                                >
                                  <Minus className="h-3.5 w-3.5" />
                                </button>
                                <span className="min-w-[1.75rem] text-center text-xs font-semibold tabular-nums text-[#2C1B10]">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => onUpdateQuantity(item.key, 1)}
                                  aria-label="Aumentar cantidad"
                                  className="inline-flex h-7 w-7 items-center justify-center text-[#2C1B10] hover:bg-[#FAF7F2]"
                                >
                                  <Plus className="h-3.5 w-3.5" />
                                </button>
                              </div>

                              <span className="text-sm font-semibold tabular-nums text-[#2C1B10]">
                                {formatCOP(size.price * item.quantity)}
                              </span>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="border-t border-[#2C1B10]/10 bg-white px-6 py-5">
                  <div className="space-y-1.5 text-sm">
                    <div className="flex justify-between text-[#6E5A4F]">
                      <span>Subtotal</span>
                      <span className="tabular-nums">{formatCOP(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-[#6E5A4F]">
                      <span>Envío estimado</span>
                      <span className="tabular-nums">
                        {shippingCost === 0 ? 'Gratis' : formatCOP(shippingCost)}
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-[#2C1B10]/10 pt-2 text-base font-semibold text-[#2C1B10]">
                      <span>Total</span>
                      <span className="tabular-nums">{formatCOP(total)}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setStep('checkout')}
                    className="mt-4 w-full rounded-lg bg-[#2E5339] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#22402B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E5339]"
                  >
                    Continuar con el pedido
                  </button>
                </div>
              </>
            )}
          </>
        )}

        {/* Step 2: Checkout Form */}
        {step === 'checkout' && (
          <form onSubmit={handleCheckoutSubmit} className="flex flex-1 flex-col justify-between overflow-y-auto px-6 py-5">
            <div className="space-y-4">
              <p className="text-sm text-[#6E5A4F]">
                Completa tus datos para confirmar el pedido y coordinar la entrega directamente contigo.
              </p>

              {formError && (
                <div className="rounded-lg border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800">
                  {formError}
                </div>
              )}

              <div>
                <label htmlFor="checkout-name" className="block text-xs font-semibold text-[#2C1B10]">
                  Nombre completo
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Ej. Laura Gómez"
                  className="mt-1.5 w-full rounded-lg border border-[#2C1B10]/15 bg-white px-3.5 py-2.5 text-sm text-[#2C1B10] placeholder:text-[#6E5A4F]/60 focus:border-[#2E5339] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="checkout-phone" className="block text-xs font-semibold text-[#2C1B10]">
                  Teléfono / WhatsApp
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Ej. 300 123 4567"
                  className="mt-1.5 w-full rounded-lg border border-[#2C1B10]/15 bg-white px-3.5 py-2.5 text-sm text-[#2C1B10] placeholder:text-[#6E5A4F]/60 focus:border-[#2E5339] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="checkout-address" className="block text-xs font-semibold text-[#2C1B10]">
                  Ciudad y dirección de entrega
                </label>
                <input
                  id="checkout-address"
                  type="text"
                  required
                  value={cityAddress}
                  onChange={(e) => setCityAddress(e.target.value)}
                  placeholder="Ej. Medellín, Barrio Laureles, Cra 70 # 35-20"
                  className="mt-1.5 w-full rounded-lg border border-[#2C1B10]/15 bg-white px-3.5 py-2.5 text-sm text-[#2C1B10] placeholder:text-[#6E5A4F]/60 focus:border-[#2E5339] focus:outline-none"
                />
              </div>

              <div>
                <span className="block text-xs font-semibold text-[#2C1B10]">Método de pago</span>
                <div className="mt-1.5 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('contraentrega')}
                    className={`rounded-lg border px-3 py-2.5 text-left text-xs font-medium transition-colors ${
                      paymentMethod === 'contraentrega'
                        ? 'border-[#2E5339] bg-white text-[#2C1B10]'
                        : 'border-[#2C1B10]/15 text-[#6E5A4F]'
                    }`}
                  >
                    Pago contraentrega
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('transferencia')}
                    className={`rounded-lg border px-3 py-2.5 text-left text-xs font-medium transition-colors ${
                      paymentMethod === 'transferencia'
                        ? 'border-[#2E5339] bg-white text-[#2C1B10]'
                        : 'border-[#2C1B10]/15 text-[#6E5A4F]'
                    }`}
                  >
                    Nequi / Bancolombia
                  </button>
                </div>
              </div>

              <div>
                <label htmlFor="checkout-notes" className="block text-xs font-semibold text-[#2C1B10]">
                  Notas adicionales (opcional)
                </label>
                <textarea
                  id="checkout-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ej. Para regalo, entregar en portería..."
                  className="mt-1.5 w-full rounded-lg border border-[#2C1B10]/15 bg-white px-3.5 py-2 text-sm text-[#2C1B10] placeholder:text-[#6E5A4F]/60 focus:border-[#2E5339] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-6 border-t border-[#2C1B10]/10 pt-4">
              <div className="mb-3 flex items-center justify-between text-sm font-semibold text-[#2C1B10]">
                <span>Total a pagar</span>
                <span className="tabular-nums">{formatCOP(total)}</span>
              </div>
              <button
                type="submit"
                className="w-full rounded-lg bg-[#2E5339] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#22402B]"
              >
                Confirmar pedido
              </button>
            </div>
          </form>
        )}

        {/* Step 3: Confirmation Receipt */}
        {step === 'confirmed' && confirmedOrder && (
          <div className="flex flex-1 flex-col justify-between overflow-y-auto px-6 py-6">
            <div>
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#2E5339]/10 text-[#2E5339]">
                <Check className="h-5 w-5" />
              </div>

              <h3 className="mt-4 font-display text-2xl font-semibold text-[#2C1B10]">
                Pedido {confirmedOrder.orderNumber} recibido
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6E5A4F]">
                Gracias, <strong className="text-[#2C1B10]">{confirmedOrder.customerName}</strong>. Estamos alistando tus mermeladas artesanales y nos comunicaremos al{' '}
                <strong className="text-[#2C1B10]">{confirmedOrder.phone}</strong> para coordinar la entrega.
              </p>

              <div className="mt-6 rounded-xl border border-[#2C1B10]/10 bg-white p-4 text-sm">
                <p className="text-xs font-semibold text-[#6E5A4F]">Resumen del pedido</p>
                <ul className="mt-3 space-y-2 border-b border-[#2C1B10]/10 pb-3 text-xs text-[#2C1B10]">
                  {confirmedOrder.itemsSummary.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
                <div className="mt-3 space-y-1 text-xs text-[#6E5A4F]">
                  <p>
                    <strong className="text-[#2C1B10]">Dirección:</strong> {confirmedOrder.cityAddress}
                  </p>
                  <p>
                    <strong className="text-[#2C1B10]">Pago:</strong> {confirmedOrder.paymentMethod}
                  </p>
                  <p className="pt-1 text-sm font-semibold tabular-nums text-[#2C1B10]">
                    Total: {formatCOP(confirmedOrder.total)}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-2.5">
              <a
                href={`mailto:Almadecampo.artesanales@gmail.com?subject=${encodeURIComponent(
                  `Pedido ${confirmedOrder.orderNumber} — Alma de Campo`
                )}&body=${encodeURIComponent(
                  [
                    `Pedido ${confirmedOrder.orderNumber} — Alma de Campo`,
                    `Cliente: ${confirmedOrder.customerName}`,
                    `Teléfono: ${confirmedOrder.phone}`,
                    `Entrega: ${confirmedOrder.cityAddress}`,
                    `Pago: ${confirmedOrder.paymentMethod}`,
                    '',
                    ...confirmedOrder.itemsSummary,
                    `Total: ${formatCOP(confirmedOrder.total)}`,
                  ].join('\n')
                )}`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#2E5339] bg-white px-4 py-2.5 text-sm font-medium text-[#2E5339] transition-colors hover:bg-[#F4EFE6]"
              >
                <span>Enviar pedido por correo</span>
              </a>

              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#2C1B10]/15 bg-white px-4 py-2.5 text-sm font-medium text-[#2C1B10] transition-colors hover:bg-[#F4EFE6]"
              >
                {copiedReceipt ? (
                  <>
                    <Check className="h-4 w-4 text-[#2E5339]" />
                    <span>Resumen copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>Copiar resumen del pedido</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleResetAndClose}
                className="w-full rounded-lg bg-[#2E5339] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#22402B]"
              >
                Seguir explorando
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
