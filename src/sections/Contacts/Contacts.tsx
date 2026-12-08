import { useState } from "react";
import {
  UiBadge,
  UiButton,
  UiInput,
  UiModal,
  UiSwitch,
} from "as-ui-lib";

import styles from "./styles.module.css";

interface IErrors {
  name?: string;
  phone?: string;
  email?: string;
}

const EMAIL_REGEXP = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validate = (name: string, phone: string, email: string): IErrors => {
  const errors: IErrors = {};

  if (name.trim().length < 2) {
    errors.name = "Введите имя";
  }
  if (phone.replace(/\D/g, "").length < 10) {
    errors.phone = "Введите телефон полностью";
  }
  if (email && !EMAIL_REGEXP.test(email)) {
    errors.email = "Проверьте адрес почты";
  }

  return errors;
};

const Contacts = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [subscribe, setSubscribe] = useState(true);
  const [errors, setErrors] = useState<IErrors>({});
  const [sentName, setSentName] = useState<string | null>(null);

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validate(name, phone, email);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    // Здесь мог бы быть запрос на сервер
    setSentName(name.trim());
    setName("");
    setPhone("");
    setEmail("");
  };

  return (
    <section id="contacts" className="section">
      <div className={`container ${styles.inner}`}>
        <div className={styles.info}>
          <UiBadge color="neutral">Контакты</UiBadge>
          <h2 className="section-title">Остались вопросы?</h2>
          <p className="section-subtitle">
            Оставьте телефон — бариста перезвонит, поможет выбрать кофе под
            ваш способ заваривания и расскажет об оптовых условиях.
          </p>
          <ul className={styles.contacts}>
            <li>📍 Москва, ул. Обжарочная, 7</li>
            <li>📞 +7 (900) 000-00-00</li>
            <li>🕘 Ежедневно с 9:00 до 21:00</li>
          </ul>
        </div>

        <form className={styles.form} onSubmit={onSubmit} noValidate>
          <UiInput
            label="Имя"
            name="name"
            placeholder="Как к вам обращаться"
            value={name}
            setValue={setName}
            error={errors.name}
            required
          />
          <UiInput
            label="Телефон"
            name="phone"
            type="tel"
            placeholder="+7 (900) 000-00-00"
            value={phone}
            setValue={setPhone}
            error={errors.phone}
            required
          />
          <UiInput
            label="Email"
            name="email"
            type="email"
            placeholder="you@example.com"
            hint="Необязательно — пришлём прайс на почту"
            value={email}
            setValue={setEmail}
            error={errors.email}
          />
          <UiSwitch
            label="Получать новости о свежих обжарках"
            checked={subscribe}
            setChecked={setSubscribe}
          />
          <UiButton type="submit" size="lg" fullWidth>
            Отправить заявку
          </UiButton>
        </form>
      </div>

      <UiModal
        open={sentName !== null}
        onClose={() => setSentName(null)}
        title="Заявка отправлена"
        size="sm"
      >
        <UiModal.Body>
          Спасибо, {sentName}! Мы перезвоним в течение 15 минут в рабочее время.
          {subscribe && " А ещё будем присылать новости о свежих обжарках."}
        </UiModal.Body>
        <UiModal.Footer>
          <UiButton onClick={() => setSentName(null)}>Отлично</UiButton>
        </UiModal.Footer>
      </UiModal>
    </section>
  );
};

export default Contacts;
