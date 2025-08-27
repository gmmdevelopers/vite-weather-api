import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import "@testing-library/jest-dom";
import SearchForm from "./SearchForm";

describe("SearchForm", () => {
  it("renders the input and disabled button initially", () => {
    const handleSubmit = vi.fn();
    render(<SearchForm handleSubmit={handleSubmit} loading={false} />);

    const input = screen.getByPlaceholderText(
      /Ej: Santiago, Concepción, Antofagasta/i,
    );
    const button = screen.getByRole("button", { name: /Buscar/i });

    expect(input).toBeInTheDocument();
    expect(button).toBeDisabled();
  });

  it("enables the button when typing in the input", () => {
    const handleSubmit = vi.fn();
    render(<SearchForm handleSubmit={handleSubmit} loading={false} />);

    const input = screen.getByPlaceholderText(
      /Ej: Santiago, Concepción, Antofagasta/i,
    );
    const button = screen.getByRole("button", { name: /Buscar/i });

    fireEvent.change(input, { target: { value: "Santiago" } });

    expect(button).not.toBeDisabled();
  });

  it("calls handleSubmit with the entered city on form submit", () => {
    const handleSubmit = vi.fn((e) => e.preventDefault());
    render(<SearchForm handleSubmit={handleSubmit} loading={false} />);

    const input = screen.getByPlaceholderText(
      /Ej: Santiago, Concepción, Antofagasta/i,
    );
    const button = screen.getByRole("button", { name: /Buscar/i });

    fireEvent.change(input, { target: { value: "Santiago" } });
    fireEvent.click(button);

    expect(handleSubmit).toHaveBeenCalledTimes(1);
    expect((input as HTMLInputElement).value).toBe("Santiago");
  });

  it("shows 'Buscando...' and disables the button when loading is true", () => {
    const handleSubmit = vi.fn();
    render(<SearchForm handleSubmit={handleSubmit} loading={true} />);

    const button = screen.getByRole("button", { name: /Buscando/i });

    expect(button).toBeDisabled();
    expect(screen.getByText(/Buscando/i)).toBeInTheDocument();
  });
});
