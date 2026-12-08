import { UiBadge, UiCard } from "as-ui-lib";

import { ADVANTAGES } from "../../data";
import styles from "./styles.module.css";

const Advantages = () => {
  return (
    <section id="about" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <UiBadge color="neutral">О нас</UiBadge>
          <h2 className="section-title">Почему наш кофе вкуснее</h2>
          <p className="section-subtitle">
            Мы контролируем каждый шаг — от выбора зерна до момента, когда пачка
            оказывается у вас.
          </p>
        </div>
        <div className={styles.grid}>
          {ADVANTAGES.map((item) => (
            <UiCard
              key={item.title}
              variant="outlined"
              badge={item.badge}
              badgeColor="primary"
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Advantages;
