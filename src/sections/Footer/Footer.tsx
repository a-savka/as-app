import { NAV_LINKS } from "../../data";
import styles from "./styles.module.css";

const Footer = () => {
  return (
    <footer className={styles.wrapper}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <strong>☕ Зерно</strong>
          <span>Обжарочная мастерская, {new Date().getFullYear()}</span>
        </div>
        <nav aria-label="Навигация в подвале">
          <ul className={styles.links}>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <span className={styles.note}>
          Учебный проект. Интерфейс собран на{" "}
          <a
            href="https://www.npmjs.com/package/as-ui-lib"
            target="_blank"
            rel="noreferrer"
          >
            as-ui-lib
          </a>
        </span>
      </div>
    </footer>
  );
};

export default Footer;
