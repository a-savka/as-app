import { useState } from "react";
import { UiBadge, UiButton, UiCard, UiModal } from "as-ui-lib";

import { PRODUCTS, type IProduct } from "../../data";
import styles from "./styles.module.css";

interface IProps {
  onAddToCart: (product: IProduct, quantity: number) => void;
}

const formatPrice = (value: number): string =>
  `${new Intl.NumberFormat("ru-RU").format(value)} ₽`;

const Catalog = (props: IProps) => {
  const { onAddToCart } = props;

  // Товар, выбранный для заказа (открывает модальное окно)
  const [selected, setSelected] = useState<IProduct | null>(null);
  const [quantity, setQuantity] = useState(1);

  const openOrder = (product: IProduct) => {
    setSelected(product);
    setQuantity(1);
  };

  const closeOrder = () => {
    setSelected(null);
  };

  const confirmOrder = () => {
    if (selected) {
      onAddToCart(selected, quantity);
    }
    closeOrder();
  };

  return (
    <section id="catalog" className="section">
      <div className="container">
        <div className="section-header">
          <UiBadge color="neutral">Каталог</UiBadge>
          <h2 className="section-title">Кофе этого сезона</h2>
          <p className="section-subtitle">
            Пачка 250 г. Обжарим и отправим в течение 3 дней после заказа.
          </p>
        </div>
        <div className={styles.grid}>
          {PRODUCTS.map((product) => (
            <UiCard
              key={product.id}
              title={product.title}
              description={product.description}
              image={product.image}
              imageAlt={`Пачка кофе «${product.title}»`}
              price={product.price}
              oldPrice={product.oldPrice}
              badge={product.badge}
              badgeColor={product.badgeColor}
              actionLabel="В корзину"
              onAction={() => openOrder(product)}
            />
          ))}
        </div>
      </div>

      <UiModal
        open={selected !== null}
        onClose={closeOrder}
        title="Добавить в корзину"
        size="sm"
      >
        {selected && (
          <>
            <UiModal.Body>
              <div className={styles.order}>
                <img
                  src={selected.image}
                  alt=""
                  className={styles.orderImage}
                />
                <div>
                  <strong>{selected.title}</strong>
                  <div className={styles.orderPrice}>
                    {formatPrice(selected.price)} / 250 г
                  </div>
                </div>
              </div>
              <div className={styles.quantity}>
                <span>Количество</span>
                <div className={styles.counter}>
                  <UiButton
                    size="sm"
                    variant="outlined"
                    aria-label="Уменьшить количество"
                    disabled={quantity <= 1}
                    onClick={() => setQuantity((count) => count - 1)}
                  >
                    −
                  </UiButton>
                  <span className={styles.count} aria-live="polite">
                    {quantity}
                  </span>
                  <UiButton
                    size="sm"
                    variant="outlined"
                    aria-label="Увеличить количество"
                    disabled={quantity >= 10}
                    onClick={() => setQuantity((count) => count + 1)}
                  >
                    +
                  </UiButton>
                </div>
              </div>
              <div className={styles.total}>
                Итого: <strong>{formatPrice(selected.price * quantity)}</strong>
              </div>
            </UiModal.Body>
            <UiModal.Footer>
              <UiButton variant="text" onClick={closeOrder}>
                Отмена
              </UiButton>
              <UiButton onClick={confirmOrder}>Добавить</UiButton>
            </UiModal.Footer>
          </>
        )}
      </UiModal>
    </section>
  );
};

export default Catalog;
