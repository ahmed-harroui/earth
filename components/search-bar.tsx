"use client"

import { useState } from "react"
import { Search, Globe, Sparkles } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { getAllCountries } from "@/lib/continents-data"

interface SearchBarProps {
  onSearch: (country: string) => void
}

export function SearchBar({ onSearch }: SearchBarProps) {
  const [query, setQuery] = useState("")
  const [suggestions, setSuggestions] = useState<string[]>([])
  const [isFocused, setIsFocused] = useState(false)

  const allCountries = getAllCountries()

  const handleInputChange = (value: string) => {
    setQuery(value)
    if (value.length > 0) {
      const filtered = allCountries.filter((country) => country.toLowerCase().includes(value.toLowerCase()))
      setSuggestions(filtered.slice(0, 5))
    } else {
      setSuggestions([])
    }
  }

  const handleSearch = (country: string) => {
    setQuery(country)
    setSuggestions([])
    setIsFocused(false)
    onSearch(country)
  }

  return (
    <div className="relative z-10 w-full max-w-2xl">
      <div className={`relative transition-all duration-300 ${isFocused ? "scale-105" : "scale-100"}`}>
        {/* Futuristic glow effect */}
        <div
          className={`absolute -inset-1 rounded-2xl bg-gradient-to-r from-cyan-500/30 via-blue-500/30 to-purple-500/30 blur-xl transition-opacity duration-300 ${
            isFocused ? "opacity-100" : "opacity-0"
          }`}
        />

        <div className="relative flex items-center gap-2 rounded-2xl border border-white/20 bg-black/40 p-2 backdrop-blur-xl">
          <div className="flex items-center gap-2 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 px-4 py-3">
            <Globe className="h-5 w-5 text-cyan-400" />
            <Sparkles className="h-4 w-4 animate-pulse text-purple-400" />
          </div>

          <Input
            type="text"
            placeholder="Explore the world... (e.g., Morocco, France, Japan)"
            value={query}
            onChange={(e) => handleInputChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setTimeout(() => setIsFocused(false), 200)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && query) {
                handleSearch(query)
              }
            }}
            className="flex-1 border-0 bg-transparent text-white placeholder:text-white/50 focus-visible:ring-0 focus-visible:ring-offset-0"
          />

          <Button
            onClick={() => query && handleSearch(query)}
            size="icon"
            className="h-12 w-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/50 transition-all hover:scale-105 hover:from-cyan-400 hover:to-blue-500"
          >
            <Search className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Suggestions dropdown */}
      {suggestions.length > 0 && isFocused && (
        <div className="absolute mt-2 w-full rounded-xl border border-white/20 bg-black/60 backdrop-blur-xl">
          {suggestions.map((country, index) => (
            <button
              key={index}
              onClick={() => handleSearch(country)}
              className="flex w-full items-center gap-3 px-4 py-3 text-left text-white transition-colors hover:bg-white/10"
            >
              <Globe className="h-4 w-4 text-cyan-400" />
              <span>{country}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
