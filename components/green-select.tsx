"use client";

import { Check, ChevronDown } from "lucide-react";
import { useLayoutEffect, useRef, useState, type FocusEvent, type KeyboardEvent } from "react";

type GreenSelectOption = { value: string; label: string };

export function GreenSelect({
  id,
  name,
  labelId,
  placeholder,
  options,
  value,
  invalid = false,
  onSelect,
}: {
  id: string;
  name: string;
  labelId: string;
  placeholder: string;
  options: readonly GreenSelectOption[];
  value: string;
  invalid?: boolean;
  onSelect: () => void;
}) {
  const root = useRef<HTMLDivElement>(null);
  const [selectedValue, setSelectedValue] = useState(value);
  const selectedIndex = options.findIndex((option) => option.value === selectedValue);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(selectedIndex + 1);
  const [menuLayout, setMenuLayout] = useState({ above: false, maxHeight: 260 });
  const selectedOption = options[selectedIndex];
  const listboxId = `${id}-listbox`;

  useLayoutEffect(() => {
    if (!open) return;

    function updatePosition() {
      const trigger = root.current?.querySelector(".green-select__trigger");
      const menu = root.current?.querySelector(".green-select__listbox");
      if (!trigger || !menu) return;

      const triggerBounds = trigger.getBoundingClientRect();
      const desiredHeight = Math.min(menu.scrollHeight, 260, window.innerHeight * 0.42);
      const spaceBelow = window.innerHeight - triggerBounds.bottom - 12;
      const spaceAbove = triggerBounds.top - 12;
      const above = spaceBelow < desiredHeight && spaceAbove > spaceBelow;
      const availableSpace = above ? spaceAbove : spaceBelow;
      const maxHeight = Math.max(72, Math.min(260, window.innerHeight * 0.42, availableSpace));

      setMenuLayout((current) => current.above === above && current.maxHeight === maxHeight
        ? current
        : { above, maxHeight });
    }

    function handleResize() {
      const trigger = root.current?.querySelector(".green-select__trigger");
      if (trigger) {
        const bounds = trigger.getBoundingClientRect();
        if (bounds.bottom <= 0 || bounds.top >= window.innerHeight) {
          trigger.scrollIntoView({ block: "nearest", inline: "nearest" });
        }
      }
      updatePosition();
    }

    updatePosition();
    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", updatePosition, true);
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [open]);

  function choose(index: number) {
    const option = options[index - 1];
    if (!option) return;
    setSelectedValue(option.value);
    setActiveIndex(index);
    setOpen(false);
    onSelect();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const direction = event.key === "ArrowDown" ? 1 : -1;
      setOpen(true);
      setActiveIndex((current) => {
        if (current < 1) return direction > 0 ? 1 : options.length;
        return ((current - 1 + direction + options.length) % options.length) + 1;
      });
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (open) choose(activeIndex);
      else {
        setActiveIndex(selectedIndex + 1);
        setOpen(true);
      }
    } else if (event.key === "Escape" && open) {
      event.preventDefault();
      setOpen(false);
    } else if (event.key === "Home" && open) {
      event.preventDefault();
      setActiveIndex(1);
    } else if (event.key === "End" && open) {
      event.preventDefault();
      setActiveIndex(options.length);
    }
  }

  function handleBlur(event: FocusEvent<HTMLDivElement>) {
    if (!root.current?.contains(event.relatedTarget as Node | null)) setOpen(false);
  }

  return (
    <div className="green-select" ref={root} onBlur={handleBlur}>
      <input type="hidden" name={name} value={selectedValue} readOnly />
      <button
        id={id}
        type="button"
        className="green-select__trigger"
        role="combobox"
        aria-labelledby={labelId}
        aria-required="true"
        aria-invalid={invalid || undefined}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-activedescendant={open ? `${listboxId}-option-${activeIndex}` : undefined}
        onClick={() => {
          setActiveIndex(selectedIndex + 1);
          setOpen((current) => !current);
        }}
        onKeyDown={handleKeyDown}
      >
        <span className={!selectedOption ? "green-select__placeholder" : undefined}>
          {selectedOption?.label ?? placeholder}
        </span>
        <ChevronDown size={18} aria-hidden="true" />
      </button>
      {open && (
        <div
          className={`green-select__listbox${menuLayout.above ? " green-select__listbox--above" : ""}`}
          id={listboxId}
          role="listbox"
          aria-labelledby={labelId}
          style={{ maxHeight: menuLayout.maxHeight }}
        >
          <div
            id={`${listboxId}-option-0`}
            className="green-select__option green-select__option--placeholder"
            role="option"
            aria-disabled="true"
            aria-selected={activeIndex === 0}
            onMouseDown={(event) => event.preventDefault()}
          >
            {placeholder}
          </div>
          {options.map((option, index) => {
            const optionIndex = index + 1;
            return (
              <div
                id={`${listboxId}-option-${optionIndex}`}
                key={option.value}
                className="green-select__option"
                role="option"
                aria-selected={activeIndex === optionIndex}
                data-current={value === option.value || undefined}
                onMouseDown={(event) => event.preventDefault()}
                onMouseEnter={() => setActiveIndex(optionIndex)}
                onClick={() => choose(optionIndex)}
              >
                <span>{option.label}</span>
                {value === option.value && <Check size={16} aria-hidden="true" />}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
