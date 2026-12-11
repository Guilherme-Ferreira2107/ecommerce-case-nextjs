import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { QuantityStepper } from "./QuantityStepper";

describe("QuantityStepper", () => {
  it("calls onChange with quantity + 1 when the increase button is clicked", async () => {
    const onChange = vi.fn();
    const user = userEvent.setup();
    render(
      <QuantityStepper quantity={2} onChange={onChange} itemLabel="Camisa" />,
    );

    await user.click(screen.getByRole("button", { name: /aumentar/i }));

    expect(onChange).toHaveBeenCalledWith(3);
  });

  it("calls onChange with quantity - 1 when the decrease button is clicked", async () => {
    const onChange = vi.fn();
    const user = userEvent.setup();
    render(
      <QuantityStepper quantity={2} onChange={onChange} itemLabel="Camisa" />,
    );

    await user.click(screen.getByRole("button", { name: /diminuir/i }));

    expect(onChange).toHaveBeenCalledWith(1);
  });

  it("disables the decrease button at the minimum quantity", () => {
    const onChange = vi.fn();
    render(
      <QuantityStepper quantity={1} onChange={onChange} itemLabel="Camisa" />,
    );

    expect(screen.getByRole("button", { name: /diminuir/i })).toBeDisabled();
  });

  it("disables the increase button once the max is reached", () => {
    const onChange = vi.fn();
    render(
      <QuantityStepper
        quantity={5}
        onChange={onChange}
        itemLabel="Camisa"
        max={5}
      />,
    );

    expect(screen.getByRole("button", { name: /aumentar/i })).toBeDisabled();
  });

  it("keeps the increase button enabled below the max", () => {
    const onChange = vi.fn();
    render(
      <QuantityStepper
        quantity={2}
        onChange={onChange}
        itemLabel="Camisa"
        max={5}
      />,
    );

    expect(screen.getByRole("button", { name: /aumentar/i })).toBeEnabled();
  });
});
