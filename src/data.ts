import type { IUiAccordionItem, IUiNavLink, UiBadgeColor } from "as-ui-lib";

export interface IProduct {
  id: string;
  title: string;
  description: string;
  image: string;
  price: number;
  oldPrice?: number;
  badge?: string;
  badgeColor?: UiBadgeColor;
}

export const NAV_LINKS: IUiNavLink[] = [
  { label: "О нас", href: "#about" },
  { label: "Каталог", href: "#catalog" },
  { label: "Вопросы", href: "#faq" },
  { label: "Контакты", href: "#contacts" },
];

export const ADVANTAGES = [
  {
    badge: "Свежесть",
    title: "Обжарка под заказ",
    description:
      "Обжариваем зерно дважды в неделю и отправляем не позднее 3 дней после обжарки.",
  },
  {
    badge: "Качество",
    title: "Только specialty",
    description:
      "Покупаем зелёное зерно с оценкой от 84 баллов у проверенных импортёров.",
  },
  {
    badge: "Доставка",
    title: "Быстро по всей России",
    description:
      "По городу — в день заказа, в регионы — от 2 до 5 дней. От 2000 ₽ бесплатно.",
  },
];

export const PRODUCTS: IProduct[] = [
  {
    id: "ethiopia",
    title: "Эфиопия Иргачефф",
    description: "Жасмин, бергамот, персик. Светлая обжарка для фильтра.",
    image: `${import.meta.env.BASE_URL}images/ethiopia.svg`,
    price: 890,
    badge: "Хит",
    badgeColor: "secondary",
  },
  {
    id: "colombia",
    title: "Колумбия Уила",
    description: "Карамель, красное яблоко, молочный шоколад.",
    image: `${import.meta.env.BASE_URL}images/colombia.svg`,
    price: 790,
  },
  {
    id: "kenya",
    title: "Кения Ньери",
    description: "Чёрная смородина, грейпфрут, яркая кислотность.",
    image: `${import.meta.env.BASE_URL}images/kenya.svg`,
    price: 990,
    badge: "Новинка",
    badgeColor: "success",
  },
  {
    id: "brazil",
    title: "Бразилия Серрадо",
    description: "Орехи, какао, низкая кислотность. Идеален с молоком.",
    image: `${import.meta.env.BASE_URL}images/brazil.svg`,
    price: 650,
  },
  {
    id: "espresso",
    title: "Эспрессо-смесь «Утро»",
    description: "Тёмный шоколад и жареный фундук. Для эспрессо и турки.",
    image: `${import.meta.env.BASE_URL}images/espresso.svg`,
    price: 720,
    oldPrice: 900,
    badge: "-20%",
    badgeColor: "danger",
  },
  {
    id: "decaf",
    title: "Колумбия без кофеина",
    description: "Мягкий вкус с нотами печенья. Можно пить вечером.",
    image: `${import.meta.env.BASE_URL}images/decaf.svg`,
    price: 840,
  },
];

export const FAQ: IUiAccordionItem[] = [
  {
    id: "grind",
    title: "Можно ли заказать молотый кофе?",
    content:
      "Да. В комментарии к заказу укажите способ заваривания — смелем зерно под него.",
  },
  {
    id: "fresh",
    title: "Как долго кофе остаётся свежим?",
    content:
      "Лучший вкус — с 5-го по 30-й день после обжарки. Храните пачку закрытой, без света и влаги.",
  },
  {
    id: "delivery",
    title: "Сколько стоит доставка?",
    content:
      "По городу — 250 ₽, в регионы — по тарифу СДЭК. При заказе от 2000 ₽ доставка бесплатная.",
  },
  {
    id: "wholesale",
    title: "Работаете ли вы с кофейнями?",
    content:
      "Да, для кофеен и офисов есть оптовые цены. Оставьте заявку в форме ниже — пришлём прайс.",
  },
];
