"use client";

import { Search, X } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface CourseFiltersProps {
  categories: string[];
  search: string;
  category: string;
  level: string;
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onLevelChange: (value: string) => void;
  onReset: () => void;
}

export default function CourseFilters({
  categories,
  search,
  category,
  level,
  onSearchChange,
  onCategoryChange,
  onLevelChange,
  onReset,
}: CourseFiltersProps) {
  const hasFilters =
    search.trim() !== "" ||
    category !== "__all__" ||
    level !== "any";

  return (
    <div className="flex flex-col gap-3 md:flex-row md:flex-wrap">
      <div className="relative min-w-0 flex-1 md:min-w-60">
        <Search
          aria-hidden="true"
          className="absolute left-3 top-1/2 size-4
          -translate-y-1/2 text-muted-foreground"
        />

        <Input
          type="search"
          aria-label="Search courses"
          placeholder="Search courses..."
          value={search}
          onChange={(event) =>
            onSearchChange(event.target.value)
          }
          className="h-11 rounded-lg border-border
          bg-card pl-10"
        />
      </div>

      <Select
        value={category}
        onValueChange={(value) => {
          if (value !== null) onCategoryChange(value);
        }}
      >
        <SelectTrigger
          aria-label="Filter by category"
          className="h-11 w-full md:w-48"
        >
          <SelectValue placeholder="All categories" />
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="__all__">
            All categories
          </SelectItem>

          {categories.map((item) => (
            <SelectItem
              key={item}
              value={`category:${item}`}
            >
              {item}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={level}
        onValueChange={(value) => {
          if (value !== null) onLevelChange(value);
        }}
      >
        <SelectTrigger
          aria-label="Filter by difficulty"
          className="h-11 w-full md:w-44"
        >
          <SelectValue placeholder="All levels" />
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="any">All levels</SelectItem>
          <SelectItem value="beginner">Beginner</SelectItem>
          <SelectItem value="intermediate">
            Intermediate
          </SelectItem>
          <SelectItem value="advanced">Advanced</SelectItem>
        </SelectContent>
      </Select>

      {hasFilters && (
        <Button
          type="button"
          variant="ghost"
          onClick={onReset}
          className="h-11 text-muted-foreground"
        >
          <X className="size-4" />
          Reset
        </Button>
      )}
    </div>
  );
}