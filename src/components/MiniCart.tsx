import { useEffect, useRef } from 'react'
import type { Product } from '../data/products'
import './MiniCart.css'

interface CartItem {
  product: Product
  quantity: number
}

interface MiniCartProps {
  isOpen: boolean
  items: CartItem[]
  onClose: () => void
  onIncrease: (id: number) => void
  onDecrease: (id: number) => void
  onRemove: (id: number) => void
}

const currency = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

export default function MiniCart({
  isOpen,
  items,
  onClose,
  onIncrease,
  onDecrease,
  onRemove,
}: MiniCartProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current

    if (!dialog) return

    if (isOpen && !dialog.open) {
      dialog.showModal()
    } else if (!isOpen && dialog.open) {
      dialog.close()
    }
  }, [isOpen])

  const totalItems = items.reduce(
    (total, item) => total + item.quantity,
    0
  )

  const subtotal = items.reduce(
    (total, item) =>
      total + item.product.price * item.quantity,
    0
  )

  return (
    <dialog
      ref={dialogRef}
      className="mini-cart"
      aria-labelledby="mini-cart-title"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose()
        }
      }}
    >
      <div className="mini-cart-content">
        <div className="mini-cart-header">
          <h2 id="mini-cart-title">
            Meu carrinho ({totalItems})
          </h2>

          <button
            type="button"
            className="mini-cart-close"
            aria-label="Fechar carrinho"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <div className="mini-cart-items">
          {items.length === 0 ? (
            <p className="mini-cart-empty">
              Seu carrinho está vazio.
            </p>
          ) : (
            items.map(({ product, quantity }) => (
              <article
                className="mini-cart-item"
                key={product.id}
              >
                <img
                  src={product.image}
                  alt={product.imageAlt}
                  width={80}
                  height={80}
                />

                <div className="mini-cart-item-info">
                  <h3>{product.name}</h3>

                  <strong>
                    {currency.format(product.price)}
                  </strong>

                  <div className="mini-cart-controls">
                    <div className="quantity-control">
                      <button
                        type="button"
                        aria-label={`Diminuir quantidade de ${product.imageAlt}`}
                        onClick={() => onDecrease(product.id)}
                        disabled={quantity <= 1}
                      >
                        −
                      </button>

                      <span>{quantity}</span>

                      <button
                        type="button"
                        aria-label={`Aumentar quantidade de ${product.imageAlt}`}
                        onClick={() => onIncrease(product.id)}
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      className="mini-cart-remove"
                      aria-label={`Remover ${product.imageAlt} do carrinho`}
                      onClick={() => onRemove(product.id)}
                    >
                      Remover
                    </button>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>

        <div className="mini-cart-footer">
          <div className="mini-cart-subtotal">
            <strong>Subtotal</strong>

            <strong>
              {currency.format(subtotal)}
            </strong>
          </div>

          <button
            type="button"
            className="mini-cart-continue"
            onClick={onClose}
          >
            CONTINUAR COMPRANDO
          </button>
        </div>
      </div>
    </dialog>
  )
}
