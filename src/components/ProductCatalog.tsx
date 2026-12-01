import { useState, useEffect } from 'react';
import {
  Eye,
  ShoppingCart,
  X,
  Check,
  ShieldCheck,
  Zap,
  Package,
  Plus,
  Minus,
  CheckCircle2,
} from 'lucide-react';
import { PRODUCTS, formatRupiah, type EcoProduct } from '../data/ecovoltData';
import { SafeImage } from './SafeImage';

export interface CartItem {
  product: EcoProduct;
  quantity: number;
}

export function ProductCatalog() {
  const [selectedProduct, setSelectedProduct] = useState<EcoProduct | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerCity, setCustomerCity] = useState('');
  const [checkoutError, setCheckoutError] = useState('');
  const [orderSubmitted, setOrderSubmitted] = useState(false);

  // Close active modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProduct(null);
        setIsCheckoutOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const addToCartAndOpen = (product: EcoProduct) => {
    setOrderSubmitted(false);
    setCheckoutError('');
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setSelectedProduct(null);
    setIsCheckoutOpen(true);
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const cartTotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const cartMonthlySavings = cart.reduce(
    (sum, item) => sum + item.product.savingsPerMonthRp * item.quantity,
    0
  );
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim() || !customerCity.trim()) {
      setCheckoutError('Mohon lengkapi nama, nomor WhatsApp, dan kota pengiriman.');
      return;
    }
    if (customerPhone.replace(/\D/g, '').length < 9) {
      setCheckoutError('Masukkan nomor telepon/WhatsApp yang valid (minimal 9 digit).');
      return;
    }
    setCheckoutError('');
    setOrderSubmitted(true);
  };

  const handleFinishOrder = () => {
    setCart([]);
    setCustomerName('');
    setCustomerPhone('');
    setCustomerCity('');
    setOrderSubmitted(false);
    setIsCheckoutOpen(false);
  };

  return (
    <section id="produk" className="py-16 sm:py-20 lg:py-24 bg-[#F9FAFB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#10B981] mb-2">
              04 · Katalog Perangkat Hemat Energi
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
              Produk Unggulan Teknologi Hijau EcoVolt
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Perangkat berstandar efisiensi tinggi yang dirancang langsung untuk sistem
              kelistrikan 220V di Indonesia — mudah dipasang dan cepat balik modal.
            </p>
          </div>

          {cartCount > 0 && (
            <button
              type="button"
              onClick={() => setIsCheckoutOpen(true)}
              className="inline-flex items-center gap-2.5 px-5 py-3 bg-white border border-emerald-300 hover:border-[#065F46] text-[#065F46] rounded-xl text-sm font-semibold shadow-sm transition-colors self-start sm:self-auto whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingCart className="w-4 h-4" aria-hidden="true" />
              <span>Keranjang ({cartCount})</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="font-mono tabular-nums">{formatRupiah(cartTotal)}</span>
            </button>
          )}
        </div>

        {/* 4 Curated Product Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRODUCTS.map((product) => {
            const discountPercent = Math.round(
              ((product.originalPrice - product.price) / product.originalPrice) * 100
            );

            return (
              <article
                key={product.id}
                className="group bg-white rounded-2xl border border-slate-200/80 overflow-hidden flex flex-col justify-between transition-all duration-200 hover:border-emerald-300 hover:shadow-[0_14px_32px_-20px_rgba(6,95,70,0.28)]"
              >
                <div>
                  {/* Product Image Container */}
                  <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                    <SafeImage
                      src={product.image}
                      alt={product.imageAlt}
                      fallbackTitle={product.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    {/* Crisp Discount / Efficiency Badge requested by user */}
                    <div className="absolute top-3 left-3">
                      <span
                        className={`inline-block px-2.5 py-1 text-[11px] font-semibold rounded-md shadow-sm ${
                          product.badgeTone === 'amber'
                            ? 'bg-[#F59E0B] text-slate-950'
                            : 'bg-[#065F46] text-white'
                        }`}
                      >
                        {product.highlightBadge}
                      </span>
                    </div>
                  </div>

                  {/* Product Details */}
                  <div className="p-5 sm:p-6">
                    <p className="text-xs text-slate-500 flex items-center gap-1.5">
                      <span>{product.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{product.powerRating}</span>
                    </p>

                    <h3 className="mt-1.5 text-lg font-bold text-slate-900 leading-snug">
                      {product.name}
                    </h3>

                    <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-3">
                      {product.shortDescription}
                    </p>

                    {/* Price Block */}
                    <div className="mt-5 pt-4 border-t border-slate-100">
                      <div className="flex items-baseline gap-2 flex-wrap">
                        <span className="font-mono text-xl font-bold text-[#065F46] tabular-nums">
                          {formatRupiah(product.price)}
                        </span>
                        <span className="font-mono text-xs text-slate-400 line-through tabular-nums">
                          {formatRupiah(product.originalPrice)}
                        </span>
                        <span className="text-xs font-semibold text-amber-700">
                          -{discountPercent}%
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-500 tabular-nums">
                        Estimasi hemat listrik ~{formatRupiah(product.savingsPerMonthRp)}/bln
                      </p>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="px-5 pb-5 sm:px-6 sm:pb-6 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(product)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold text-slate-700 bg-[#F9FAFB] hover:bg-slate-100 border border-slate-200 rounded-xl transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                  >
                    <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Detail Produk</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => addToCartAndOpen(product)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold text-white bg-[#065F46] hover:bg-[#10B981] rounded-xl transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                  >
                    <ShoppingCart className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Beli Sekarang</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Product Detail Pop-up Modal */}
      {selectedProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/60 backdrop-blur-xs"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs text-slate-500">
                  {selectedProduct.category} · {selectedProduct.warranty}
                </p>
                <h3
                  id="product-modal-title"
                  className="text-lg sm:text-xl font-bold text-slate-900"
                >
                  {selectedProduct.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                aria-label="Tutup detail produk"
                className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                {/* Product Visual */}
                <div className="md:col-span-5">
                  <div className="aspect-[4/3] rounded-xl overflow-hidden bg-slate-100 border border-slate-200/80">
                    <SafeImage
                      src={selectedProduct.image}
                      alt={selectedProduct.imageAlt}
                      fallbackTitle={selectedProduct.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="mt-4 p-4 rounded-xl bg-emerald-50/70 border border-emerald-200/70">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#065F46]">
                      <Zap className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
                      <span>Estimasi Penghematan &amp; Balik Modal</span>
                    </div>
                    <p className="mt-1.5 text-sm font-mono font-semibold text-slate-900 tabular-nums">
                      ~{formatRupiah(selectedProduct.savingsPerMonthRp)} / bulan
                    </p>
                    <p className="mt-0.5 text-xs text-slate-600 tabular-nums">
                      Perkiraan balik modal dalam ~
                      {Math.max(
                        1,
                        Math.round(selectedProduct.price / selectedProduct.savingsPerMonthRp)
                      )}{' '}
                      bulan pemakaian aktif.
                    </p>
                  </div>
                </div>

                {/* Product Information & Specs */}
                <div className="md:col-span-7 flex flex-col justify-between">
                  <div>
                    <span
                      className={`inline-block px-2.5 py-1 text-xs font-semibold rounded-md ${
                        selectedProduct.badgeTone === 'amber'
                          ? 'bg-[#F59E0B] text-slate-950'
                          : 'bg-[#065F46] text-white'
                      }`}
                    >
                      {selectedProduct.highlightBadge}
                    </span>

                    <div className="mt-3 flex items-baseline gap-3">
                      <span className="font-mono text-2xl sm:text-3xl font-bold text-[#065F46] tabular-nums">
                        {formatRupiah(selectedProduct.price)}
                      </span>
                      <span className="font-mono text-sm text-slate-400 line-through tabular-nums">
                        {formatRupiah(selectedProduct.originalPrice)}
                      </span>
                    </div>

                    <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                      {selectedProduct.fullDescription}
                    </p>

                    {/* Specs Table */}
                    <div className="mt-6">
                      <h4 className="text-xs font-bold text-slate-900 mb-3">
                        Spesifikasi Teknis
                      </h4>
                      <dl className="divide-y divide-slate-100 border-y border-slate-200/80 text-sm">
                        {selectedProduct.specs.map((spec) => (
                          <div
                            key={spec.label}
                            className="py-2.5 grid grid-cols-12 gap-2"
                          >
                            <dt className="col-span-5 text-xs text-slate-500">
                              {spec.label}
                            </dt>
                            <dd className="col-span-7 text-xs font-medium text-slate-900">
                              {spec.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>

                    {/* In the box */}
                    <div className="mt-5">
                      <h4 className="text-xs font-bold text-slate-900 mb-2 flex items-center gap-1.5">
                        <Package className="w-3.5 h-3.5 text-[#065F46]" aria-hidden="true" />
                        <span>Isi Paket Pembelian</span>
                      </h4>
                      <ul className="space-y-1.5">
                        {selectedProduct.inTheBox.map((item) => (
                          <li
                            key={item}
                            className="text-xs text-slate-600 flex items-start gap-2"
                          >
                            <Check
                              className="w-3.5 h-3.5 text-[#10B981] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 bg-[#F9FAFB] border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-slate-600">
                <ShieldCheck className="w-4 h-4 text-[#065F46]" aria-hidden="true" />
                <span>{selectedProduct.warranty} · Dukungan teknis seluruh Indonesia</span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProduct(null)}
                  className="px-4 py-2.5 text-sm font-semibold text-slate-700 hover:text-slate-900 cursor-pointer"
                >
                  Tutup
                </button>
                <button
                  type="button"
                  onClick={() => addToCartAndOpen(selectedProduct)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#065F46] hover:bg-[#10B981] rounded-xl transition-colors cursor-pointer"
                >
                  <ShoppingCart className="w-4 h-4" aria-hidden="true" />
                  <span>Beli Sekarang</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Interactive Order / Checkout Modal */}
      {isCheckoutOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="checkout-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/60 backdrop-blur-xs"
          onClick={() => setIsCheckoutOpen(false)}
        >
          <div
            className="bg-white rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
              <h3 id="checkout-modal-title" className="text-lg font-bold text-slate-900">
                {orderSubmitted ? 'Pesanan Berhasil Dicatat' : 'Ringkasan Pemesanan EcoVolt'}
              </h3>
              <button
                type="button"
                onClick={() => setIsCheckoutOpen(false)}
                aria-label="Tutup jendela pemesanan"
                className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {orderSubmitted ? (
              <div className="p-6 sm:p-8 text-center">
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-[#065F46] flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
                </div>
                <h4 className="text-xl font-bold text-slate-900">
                  Terima kasih, {customerName}
                </h4>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed max-w-md mx-auto">
                  Permintaan pemesanan Anda senilai{' '}
                  <span className="font-mono font-semibold text-[#065F46]">
                    {formatRupiah(cartTotal)}
                  </span>{' '}
                  untuk pengiriman ke <strong>{customerCity}</strong> telah kami terima.
                  Tim konsultan EcoVolt akan menghubungi WhatsApp Anda di{' '}
                  <span className="font-mono">{customerPhone}</span> untuk konfirmasi
                  pembayaran &amp; jadwal kirim.
                </p>
                <button
                  type="button"
                  onClick={handleFinishOrder}
                  className="mt-6 px-6 py-3 text-sm font-semibold text-white bg-[#065F46] hover:bg-[#10B981] rounded-xl transition-colors cursor-pointer"
                >
                  Selesai &amp; Kembali ke Katalog
                </button>
              </div>
            ) : cart.length === 0 ? (
              <div className="p-8 text-center">
                <p className="text-sm text-slate-600">
                  Keranjang Anda masih kosong. Pilih produk hemat energi terlebih dahulu.
                </p>
                <button
                  type="button"
                  onClick={() => setIsCheckoutOpen(false)}
                  className="mt-4 px-5 py-2.5 text-sm font-semibold text-white bg-[#065F46] rounded-xl cursor-pointer"
                >
                  Lihat Produk
                </button>
              </div>
            ) : (
              <form onSubmit={handleCheckoutSubmit} className="p-6 space-y-6">
                {/* Cart Items List */}
                <div className="divide-y divide-slate-200/80 border-b border-slate-200/80 pb-4">
                  {cart.map(({ product, quantity }) => (
                    <div
                      key={product.id}
                      className="py-3 first:pt-0 flex items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-900 truncate">
                          {product.name}
                        </p>
                        <p className="text-xs font-mono text-slate-500 tabular-nums mt-0.5">
                          {formatRupiah(product.price)} × {quantity}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, -1)}
                          aria-label={`Kurangi jumlah ${product.name}`}
                          className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-100 cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-6 text-center font-mono text-sm font-semibold tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, 1)}
                          aria-label={`Tambah jumlah ${product.name}`}
                          className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-100 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Totals */}
                <div className="bg-[#F9FAFB] rounded-xl p-4 space-y-1.5 border border-slate-200/80">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">Total Pembayaran</span>
                    <span className="font-mono text-lg font-bold text-[#065F46] tabular-nums">
                      {formatRupiah(cartTotal)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>Estimasi penghematan listrik gabungan</span>
                    <span className="font-mono font-semibold text-[#10B981] tabular-nums">
                      ~{formatRupiah(cartMonthlySavings)}/bulan
                    </span>
                  </div>
                </div>

                {/* Contact Form */}
                <div className="space-y-3.5">
                  <div>
                    <label
                      htmlFor="order-name"
                      className="block text-xs font-medium text-slate-700 mb-1"
                    >
                      Nama Lengkap
                    </label>
                    <input
                      id="order-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Contoh: Budi Santoso"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 focus:border-[#065F46] focus:ring-2 focus:ring-emerald-500/20 rounded-xl outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label
                        htmlFor="order-phone"
                        className="block text-xs font-medium text-slate-700 mb-1"
                      >
                        Nomor WhatsApp
                      </label>
                      <input
                        id="order-phone"
                        type="tel"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="0812-3456-7890"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 focus:border-[#065F46] focus:ring-2 focus:ring-emerald-500/20 rounded-xl outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="order-city"
                        className="block text-xs font-medium text-slate-700 mb-1"
                      >
                        Kota Pengiriman
                      </label>
                      <input
                        id="order-city"
                        type="text"
                        value={customerCity}
                        onChange={(e) => setCustomerCity(e.target.value)}
                        placeholder="Jakarta Selatan"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 focus:border-[#065F46] focus:ring-2 focus:ring-emerald-500/20 rounded-xl outline-none"
                      />
                    </div>
                  </div>
                </div>

                {checkoutError && (
                  <p role="alert" className="text-xs font-medium text-red-600">
                    {checkoutError}
                  </p>
                )}

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsCheckoutOpen(false)}
                    className="px-4 py-2.5 text-sm font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
                  >
                    Lanjut Belanja
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 text-sm font-semibold text-white bg-[#065F46] hover:bg-[#10B981] rounded-xl transition-colors cursor-pointer"
                  >
                    Konfirmasi Pesanan
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
