"use client";

import { useRef, useState, type KeyboardEvent } from "react";

export function useTabs(count: number, idPrefix: string, initial = 0) {
  const [active, setActive] = useState(initial);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const select = (index: number) => {
    setActive(((index % count) + count) % count);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next: number | null = null;
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        next = (index + 1) % count;
        break;
      case "ArrowLeft":
      case "ArrowUp":
        next = (index - 1 + count) % count;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = count - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    select(next);
    tabRefs.current[next]?.focus();
  };

  const getTabProps = (index: number) => ({
    id: `${idPrefix}-tab-${index}`,
    role: "tab" as const,
    "aria-selected": active === index,
    "aria-controls": `${idPrefix}-panel-${index}`,
    tabIndex: active === index ? 0 : -1,
    ref: (element: HTMLButtonElement | null) => {
      tabRefs.current[index] = element;
    },
    onClick: () => select(index),
    onKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => onKeyDown(event, index),
  });

  const getPanelProps = (index: number) => ({
    id: `${idPrefix}-panel-${index}`,
    role: "tabpanel" as const,
    "aria-labelledby": `${idPrefix}-tab-${index}`,
    tabIndex: 0,
    hidden: active !== index,
  });

  return { active, select, getTabProps, getPanelProps };
}
