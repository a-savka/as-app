# as-app — лендинг «Зерно»

Одностраничный лендинг обжарочной мастерской кофе. Интерфейс полностью собран из компонентов
библиотеки [as-ui-lib](https://www.npmjs.com/package/as-ui-lib), подключённой как NPM-зависимость.

- **Лендинг (деплой):** https://<landing-project>.vercel.app
- **Storybook библиотеки:** https://<storybook-project>.vercel.app
- **Репозиторий библиотеки:** https://github.com/<github-user>/as-ui-lib

## Секции и используемые компоненты

| Секция      | Что внутри                                                   | Компоненты as-ui-lib                     |
| ----------- | ------------------------------------------------------------ | ---------------------------------------- |
| Шапка       | навигация, переключатель темы, корзина со счётчиком         | `UiNavbar`, `UiSwitch`, `UiButton`, `UiBadge` |
| Герой       | заголовок, призыв к действию                                 | `UiBadge`, `UiButton`                    |
| О нас       | преимущества                                                 | `UiCard`, `UiBadge`                      |
| Каталог     | карточки товаров, окно добавления в корзину с количеством    | `UiCard`, `UiModal`, `UiButton`          |
| Вопросы     | FAQ                                                          | `UiAccordion`                            |
| Контакты    | форма с валидацией, подписка, окно «Заявка отправлена»       | `UiInput`, `UiSwitch`, `UiButton`, `UiModal` |

Светлая/тёмная тема переключается в шапке (`ThemeProvider` + `useTheme` из библиотеки).

## Запуск

Требуется Node.js 22.13+ (или 24).

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # продакшн-сборка в dist/
npm run preview   # просмотр собранной версии
npm run lint
```

## Структура

```
src/
  main.tsx          # ThemeProvider + подключение as-ui-lib/styles.css
  App.tsx           # сборка страницы из секций
  data.ts           # контент: ссылки, товары, FAQ
  index.css         # глобальная сетка (container, section)
  sections/         # Header, Hero, Advantages, Catalog, Faq, Contacts, Footer
public/images/      # иллюстрации товаров
```
