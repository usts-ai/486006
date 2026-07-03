import { render, screen } from "@testing-library/react";
import App from "./App";

test("affiche le titre Biorl", () => {
  render(<App />);
  const titleElement = screen.getByText(/Biorl/i);
  expect(titleElement).toBeInTheDocument();
});
