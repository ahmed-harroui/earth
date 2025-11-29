"use client"

import { useState } from "react"
import { TexturedSphere } from "@/components/textured-sphere"
import { SearchBar } from "@/components/search-bar"
import { CountryModal } from "@/components/country-modal"
import { findCountryContinent, getContinentCenter } from "@/lib/continents-data"

export default function Home() {
  const [targetRotation, setTargetRotation] = useState<{ x: number; y: number } | undefined>()
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null)
  const [isRotating, setIsRotating] = useState(true)
  const [searchedCountry, setSearchedCountry] = useState<string | null>(null)

  const handleSearch = (country: string) => {
    console.log("[v0] Searching for country:", country)

    const continent = findCountryContinent(country)
    console.log("[v0] Country continent:", continent)

    if (continent) {
      const coords = getContinentCenter(continent)
      console.log("[v0] Continent center coordinates:", coords)

      if (coords) {
        setTargetRotation(coords)
        setIsRotating(true)
        setSearchedCountry(country)
      }
    } else {
      console.log("[v0] Country not found in continent data")
      // Default to center of world if country not found
      setTargetRotation({ x: 0, y: 0 })
      setIsRotating(true)
      setSearchedCountry(country)
    }
  }

  const handleRotationComplete = () => {
    console.log("[v0] Rotation complete")
    setTargetRotation(undefined)
    setIsRotating(false)

    if (searchedCountry) {
      setSelectedCountry(searchedCountry)
    }
  }

  const handleCloseModal = () => {
    console.log("[v0] Closing modal, resuming rotation")
    setSelectedCountry(null)
    setSearchedCountry(null)
    setIsRotating(true)
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-b from-slate-950 via-blue-950 to-slate-900">
      {/* Stars background effect */}
      <div className="pointer-events-none absolute inset-0 bg-[url('/stars.svg')] opacity-50" />

      <TexturedSphere
        targetRotation={targetRotation}
        onRotationComplete={handleRotationComplete}
        isRotating={isRotating}
      />

      {/* Search bar overlay */}
      <div className="absolute left-1/2 top-8 flex w-full -translate-x-1/2 justify-center px-4">
        <SearchBar onSearch={handleSearch} />
      </div>

      {/* Title */}
      <div className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 text-center">
        <h1 className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-4xl font-bold text-transparent">
          Face Her
        </h1>
        <p className="mt-2 text-white/60">Explore the world through culture</p>
      </div>

      {/* Country modal */}
      {selectedCountry && <CountryModal country={selectedCountry} onClose={handleCloseModal} />}
    </main>
  )
}
