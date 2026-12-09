import { UiBadge, UiButton, UiNavbar, UiSwitch, useTheme } from "as-ui-lib";

import { NAV_LINKS } from "../../data";
import { scrollToSection } from "../../utils";
import styles from "./styles.module.css";

interface IProps {
  cartCount: number;
}

const Header = (props: IProps) => {
  const { cartCount } = props;

  const { theme, toggleTheme } = useTheme();

  const scrollToCatalog = () => scrollToSection("catalog");

  return (
    <UiNavbar
      sticky
      variant="transparent"
      logo={
        <a href="#top" className={styles.logo}>
          <img
            src={`${import.meta.env.BASE_URL}favicon.svg`}
            alt=""
            width={32}
            height={32}
          />
          Зерно
        </a>
      }
      links={NAV_LINKS}
      actions={
        <>
          <UiSwitch
            size="sm"
            label="Тёмная тема"
            checked={theme === "dark"}
            setChecked={toggleTheme}
          />
          <UiButton size="sm" variant="outlined" onClick={scrollToCatalog}>
            Корзина
            <UiBadge size="sm" variant="filled">
              {cartCount}
            </UiBadge>
          </UiButton>
        </>
      }
    />
  );
};

export default Header;
