import { UiAccordion, UiBadge } from "as-ui-lib";

import { FAQ } from "../../data";
import styles from "./styles.module.css";

const Faq = () => {
  return (
    <section id="faq" className="section section-alt">
      <div className={`container ${styles.inner}`}>
        <div className="section-header">
          <UiBadge color="neutral">Вопросы</UiBadge>
          <h2 className="section-title">Частые вопросы</h2>
          <p className="section-subtitle">
            Не нашли ответ? Напишите нам через форму ниже.
          </p>
        </div>
        <UiAccordion items={FAQ} defaultOpen={[FAQ[0].id]} />
      </div>
    </section>
  );
};

export default Faq;
