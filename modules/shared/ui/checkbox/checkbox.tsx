"use client";

import { useId, useState } from "react";

type Props = {
  label: string;
  name?: string;
  value?: string;
  id?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  disabled?: boolean;
  required?: boolean;
  onChange?: (checked: boolean) => void | Promise<void>;
};

export function Checkbox({
  label,
  name,
  value,
  id,
  checked,
  defaultChecked,
  disabled,
  required,
  onChange,
}: Props) {
  const generatedId = useId();
  const [selected, setSelected] = useState(defaultChecked ?? false);

  return (
    <label
      className="group/checkbox relative inline-flex min-h-9 w-fit cursor-pointer items-center gap-3 [--checkbox-color:var(--color-olive-dark)] [-webkit-tap-highlight-color:transparent] data-[disabled]:cursor-not-allowed data-[disabled]:opacity-45"
      htmlFor={id ?? generatedId}
      data-disabled={disabled || undefined}
    >
      <input
        id={id ?? generatedId}
        className="peer sr-only"
        type="checkbox"
        name={name}
        value={value}
        checked={checked ?? selected}
        disabled={disabled}
        required={required}
        onChange={async (event) => {
          setSelected(event.target.checked);
          await onChange?.(event.target.checked);
        }}
      />
      <span
        className="text-cream grid size-4.5 shrink-0 place-items-center rounded border border-[color-mix(in_srgb,var(--checkbox-color)_70%,transparent)] bg-transparent transition-[background-color,border-color,box-shadow] duration-160 peer-checked:border-[var(--checkbox-color)] peer-checked:bg-[var(--checkbox-color)] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-[var(--checkbox-color)] peer-enabled:group-hover/checkbox:shadow-[0_0_0_3px_color-mix(in_srgb,var(--checkbox-color)_10%,transparent)] motion-reduce:transition-none peer-checked:[&>svg]:opacity-100"
        aria-hidden="true"
      >
        <svg
          className="size-3.5 opacity-0 transition-opacity duration-160 motion-reduce:transition-none"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m3.5 8 3 3 6-6" />
        </svg>
      </span>
      <span className="leading-[1.6] text-inherit">{label}</span>
    </label>
  );
}
