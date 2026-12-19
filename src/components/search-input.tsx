"use client";

import { Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { shouldFocusSearch } from "@/lib/search-shortcut";

interface SearchInputProps {
  id: string;
  label: string;
  placeholder: string;
  clearLabel: string;
  query: string;
  onQueryChange: (query: string) => void;
}

export function SearchInput({
  id,
  label,
  placeholder,
  clearLabel,
  query,
  onQueryChange,
}: SearchInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const target = event.target;
      const targetIsEditable =
        target instanceof HTMLElement &&
        (target.isContentEditable || target.matches("input, textarea, select"));

      if (shouldFocusSearch(event, targetIsEditable)) {
        event.preventDefault();
        inputRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <label className="sr-only" htmlFor={id}>
        {label}
      </label>
      <div
        aria-label={label}
        className="search-box"
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setIsFocused(false);
          }
        }}
        onFocus={() => setIsFocused(true)}
        role="search"
      >
        <Search aria-hidden="true" size={18} strokeWidth={1.8} />
        <input
          aria-keyshortcuts="/"
          autoComplete="off"
          className="search-input"
          id={id}
          onChange={(event) => onQueryChange(event.currentTarget.value)}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              event.preventDefault();
              onQueryChange("");
            }
          }}
          placeholder={placeholder}
          ref={inputRef}
          type="search"
          value={query}
        />
        {query ? (
          <button
            aria-label={clearLabel}
            className="search-clear"
            onClick={() => onQueryChange("")}
            type="button"
          >
            <X aria-hidden="true" size={16} />
          </button>
        ) : (
          !isFocused && (
            <kbd aria-hidden="true" className="search-shortcut">
              /
            </kbd>
          )
        )}
      </div>
    </>
  );
}
