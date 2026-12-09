import { UiBadge, UiButton } from "as-ui-lib";

import { scrollToSection } from "../../utils";
import styles from "./styles.module.css";

const Hero = () => {
  return (
    <section id="top" className={styles.wrapper}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.text}>
          <UiBadge color="secondary">Обжарка каждую неделю</UiBadge>
          <h1 className={styles.title}>
            Свежий кофе, <span className={styles.accent}>обжаренный</span> для
            вас
          </h1>
          <p className={styles.subtitle}>
            Маленькая обжарочная мастерская: specialty-зерно со всего мира,
            честные описания вкуса и доставка за 1–5 дней.
          </p>
          <div className={styles.actions}>
            <UiButton size="lg" onClick={() => scrollToSection("catalog")}>
              Выбрать кофе
            </UiButton>
            <UiButton
              size="lg"
              variant="outlined"
              onClick={() => scrollToSection("about")}
            >
              Как мы работаем
            </UiButton>
          </div>
          <ul className={styles.stats}>
            <li>
              <strong>12</strong> сортов
            </li>
            <li>
              <strong>3 дня</strong> от обжарки
            </li>
            <li>
              <strong>4.9</strong> рейтинг
            </li>
          </ul>
        </div>
        <img
          className={styles.image}
          src={`${import.meta.env.BASE_URL}images/hero.svg`}
          alt="Чашка горячего кофе"
          width={480}
          height={420}
        />
      </div>
    </section>
  );
};

export default Hero;
