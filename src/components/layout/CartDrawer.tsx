"use client";

import { useCartStore } from "@/store/cart";
import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import Button from "@/components/ui/Button";
import { AnimatePresence, motion } from "framer-motion";

export default function CartDrawer() {
  const { isOpen, closeCart, items, updateQuantity, removeItem, total } =
    useCartStore();
  const cartTotal = useCartStore((s) => s.total());

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
            aria-hidden="true"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-[var(--color-surface)] border-l border-[var(--color-border)] z-[101] flex flex-col"
            role="dialog"
            aria-label="Shopping cart"
            aria-modal="true"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-[var(--color-border)]">
              <h2 className="text-sm font-bold tracking-widest uppercase text-[var(--color-white)]">
                Your Bag ({items.reduce((s, i) => s + i.quantity, 0)})
              </h2>
              <button
                onClick={closeCart}
                className="p-2 text-[var(--color-muted)] hover:text-[var(--color-white)] transition-colors cursor-pointer"
                aria-label="Close cart"
              >
                <X size={18} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-6">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
                  <ShoppingBag
                    size={48}
                    className="text-[var(--color-border)]"
                  />
                  <p className="text-[var(--color-muted)] text-sm">
                    Your bag is empty
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={closeCart}
                    className="mt-2"
                  >
                    Continue Shopping
                  </Button>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={`${item.product.id}-${item.size}`}
                    className="flex gap-4"
                  >
                    {/* Image */}
                    <div className="relative w-20 h-24 flex-shrink-0 bg-[var(--color-border)] overflow-hidden">
                      <Image
                        src={item.product.images[0]}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <Link
                        href={`/shop/${item.product.slug}`}
                        onClick={closeCart}
                        className="text-sm font-medium text-[var(--color-white)] hover:text-[var(--color-gold)] transition-colors line-clamp-2"
                      >
                        {item.product.name}
                      </Link>
                      <p className="text-xs text-[var(--color-muted)] mt-1">
                        Size: {item.size}
                      </p>
                      <p className="text-sm font-semibold text-[var(--color-gold)] mt-1">
                        {formatPrice(item.product.price)}
                      </p>

                      {/* Quantity */}
                      <div className="flex items-center gap-3 mt-3">
                        <div className="flex items-center border border-[var(--color-border)]">
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.size,
                                item.quantity - 1
                              )
                            }
                            className="p-1.5 text-[var(--color-muted)] hover:text-[var(--color-white)] transition-colors cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="px-3 text-xs font-medium text-[var(--color-white)]">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.size,
                                item.quantity + 1
                              )
                            }
                            className="p-1.5 text-[var(--color-muted)] hover:text-[var(--color-white)] transition-colors cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                        <button
                          onClick={() =>
                            removeItem(item.product.id, item.size)
                          }
                          className="p-1.5 text-[var(--color-muted)] hover:text-[var(--color-error)] transition-colors cursor-pointer"
                          aria-label="Remove item"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-6 py-6 border-t border-[var(--color-border)] space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium tracking-widest uppercase text-[var(--color-muted)]">
                    Subtotal
                  </span>
                  <span className="text-lg font-bold text-[var(--color-white)]">
                    {formatPrice(cartTotal)}
                  </span>
                </div>
                <p className="text-xs text-[var(--color-muted)]">
                  Shipping & taxes calculated at checkout
                </p>
                <Button variant="primary" size="lg" fullWidth>
                  Checkout
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  fullWidth
                  onClick={closeCart}
                >
                  Continue Shopping
                </Button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
