import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider } from "as-ui-lib";

// Стили библиотеки подключаются один раз в точке входа
import "as-ui-lib/styles.css";
import "./index.css";

import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider defaultTheme="light">
      <App />
    </ThemeProvider>
  </StrictMode>,
);
