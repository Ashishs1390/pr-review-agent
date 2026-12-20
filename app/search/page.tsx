"use client";

import { useMemo, useState } from "react";
import _ from "lodash";

const ITEMS = [
  "Getting started",
  "Configuring reviewers",
  "GitHub app permissions",
  "Writing review rules",
  "Model providers",
  "Billing and usage",
];

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState(ITEMS);

  const runSearch = useMemo(
    () =>
      _.debounce((q: string) => {
        const needle = q.trim().toLowerCase();
        setResults(ITEMS.filter((item) => item.toLowerCase().includes(needle)));
      }, 250),
    []
  );

  return (
    <main className="mx-auto flex max-w-xl flex-col gap-4 py-24 px-6">
      <h1 className="text-2xl font-semibold">Search docs</h1>
      <label htmlFor="search" className="sr-only">
        Search docs
      </label>
      <input
        id="search"
        type="search"
        placeholder="Search…"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          runSearch(e.target.value);
        }}
        className="h-11 rounded-md border border-zinc-300 px-3 dark:border-zinc-700"
      />
      <ul className="flex flex-col gap-2">
        {results.map((item) => (
          <li key={item} className="rounded-md border border-zinc-200 px-3 py-2 dark:border-zinc-800">
            {item}
          </li>
        ))}
      </ul>
    </main>
  );
}
