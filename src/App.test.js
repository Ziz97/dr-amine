import { render, screen } from "@testing-library/react";
import App from "./App";
import { LanguageProvider } from "./context/LanguageContext";

test("renders site brand and main heading", () => {
  render(
    <LanguageProvider>
      <App />
    </LanguageProvider>
  );
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
    "Deux expertises, une seule mission : vous redonner le sourire"
  );
  expect(screen.getByRole("link", { name: /DUO\s+SMILE Dental\s+Center/ })).toBeInTheDocument();
});
