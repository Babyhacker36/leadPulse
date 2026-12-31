"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { parseLocation } from "@/app/lib/leadGenerator";

interface SearchBoxProps {
  niche: string;
  location: string;
  onSearch: (niche: string, city: string, state: string) => void;
}

export default function SearchBox({ niche, location, onSearch }: SearchBoxProps) {
  const [error, setError] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const place = parseLocation(String(form.get("location")));
    if (!place) {
      setError('Enter a city and a two-letter state, like "Orlando, FL".');
      return;
    }
    setError("");
    onSearch(String(form.get("niche")), place.city, place.state);
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid gap-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
        <label className="text-sm font-medium">
          Type of business
          <input name="niche" defaultValue={niche} required maxLength={40} pattern=".*\S.*" className="field" />
        </label>
        <label className="text-sm font-medium">
          City and state
          <input
            name="location"
            defaultValue={location}
            required
            maxLength={60}
            aria-describedby="location-error"
            className="field"
          />
        </label>
        <button className="button justify-center">
          <Search size={18} aria-hidden /> Find leads
        </button>
      </div>
      <p id="location-error" role="alert" className="mt-2 text-sm text-red-300">
        {error}
      </p>
    </form>
  );
}
