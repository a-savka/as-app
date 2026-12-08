import { useState } from "react";

import type { IProduct } from "./data";
import Advantages from "./sections/Advantages";
import Catalog from "./sections/Catalog";
import Contacts from "./sections/Contacts";
import Faq from "./sections/Faq";
import Footer from "./sections/Footer";
import Header from "./sections/Header";
import Hero from "./sections/Hero";

const App = () => {
  // Количество пачек в корзине — показывается в шапке
  const [cartCount, setCartCount] = useState(0);

  const handleAddToCart = (_product: IProduct, quantity: number) => {
    setCartCount((count) => count + quantity);
  };

  return (
    <>
      <Header cartCount={cartCount} />
      <main>
        <Hero />
        <Advantages />
        <Catalog onAddToCart={handleAddToCart} />
        <Faq />
        <Contacts />
      </main>
      <Footer />
    </>
  );
};

export default App;
