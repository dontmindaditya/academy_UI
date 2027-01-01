"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";

import {
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";

import { Search, X } from "lucide-react";

import { Input } from "@/components/ui/input";
import { useDebounce } from "@/hooks/use-debounce";
import { cn } from "@/lib/utils";

interface SearchInputProps {
  placeholder?: string;
  parameter?: string;
  delay?: number;
  className?: string;
}

export default function SearchInput({
  placeholder = "Search...",
  parameter = "q",
  delay = 400,
  className,
}: SearchInputProps) {
  const router = useRouter();
  const pathname = usePathname();

  const searchParams = useSearchParams();

  const currentQuery = searchParams.get(parameter) ?? "";

  const [value, setValue] = useState(currentQuery);

  const dirty = useRef(false);

  const debouncedValue = useDebounce(value, delay);

  useEffect(() => {
    if (!dirty.current) {
      setValue(currentQuery);
    }
  }, [currentQuery]);

  function updateSearch(query: string) {
    const params = new URLSearchParams(
      searchParams.toString()
    );

    const normalized = query.trim();

    if (normalized) {
      params.set(parameter, normalized);
    } else {
      params.delete(parameter);
    }

    params.delete("page");
    params.delete("before");

    const queryString = params.toString();

    router.replace(
      queryString
        ? `${pathname}?${queryString}`
        : pathname,
      { scroll: false }
    );

    dirty.current = false;
  }

  useEffect(() => {
    if (!dirty.current || debouncedValue !== value) {
      return;
    }

    const query = debouncedValue.trim();

    if (query === currentQuery) {
      dirty.current = false;
      return;
    }

    const params = new URLSearchParams(
      searchParams.toString()
    );

    if (query) {
      params.set(parameter, query);
    } else {
      params.delete(parameter);
    }

    params.delete("page");
    params.delete("before");

    const queryString = params.toString();

    dirty.current = false;

    router.replace(
      queryString
        ? `${pathname}?${queryString}`
        : pathname,
      { scroll: false }
    );
  }, [
    debouncedValue,
    value,
    currentQuery,
    parameter,
    pathname,
    router,
    searchParams,
  ]);

  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    updateSearch(value);
  }

  function clearSearch() {
    setValue("");
    updateSearch("");
  }

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className={cn(
        "relative w-full max-w-md",
        className
      )}
    >
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute
        left-3 top-1/2 size-4
        -translate-y-1/2 text-muted-foreground"
      />

      <Input
        type="text"
        name={parameter}
        value={value}
        aria-label={placeholder}
        placeholder={placeholder}
        autoComplete="off"
        onChange={(event) => {
          dirty.current = true;
          setValue(event.target.value);
        }}
        className="h-11 rounded-lg border-border
        bg-card pl-10 pr-10 shadow-none
        focus-visible:border-border
        focus-visible:ring-ring"
      />

      {value && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={clearSearch}
          className="absolute right-1 top-1/2
          flex size-9 -translate-y-1/2
          items-center justify-center rounded-md
          text-muted-foreground hover:bg-muted"
        >
          <X className="size-4" />
        </button>
      )}
    </form>
  );
}