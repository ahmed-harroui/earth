"use client"

import { X, Cloud, Droplets, Wind, Thermometer, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { useEffect, useState } from "react"
import { findCountryContinent } from "@/lib/continents-data"

interface CountryModalProps {
  country: string
  onClose: () => void
}

interface WeatherData {
  temperature: number
  weatherCode: number
  windSpeed: number
  humidity: number
}

const countryCoordinates: Record<string, { lat: number; lon: number }> = {
  // Africa
  Morocco: { lat: 31.7917, lon: -7.0926 },
  Algeria: { lat: 28.0339, lon: 1.6596 },
  Tunisia: { lat: 33.8869, lon: 9.5375 },
  Libya: { lat: 26.3351, lon: 17.2283 },
  Egypt: { lat: 26.8206, lon: 30.8025 },
  Sudan: { lat: 12.8628, lon: 30.2176 },
  "South Sudan": { lat: 6.877, lon: 31.307 },
  Ethiopia: { lat: 9.145, lon: 40.4897 },
  Somalia: { lat: 5.1521, lon: 46.1996 },
  Kenya: { lat: -0.0236, lon: 37.9062 },
  Uganda: { lat: 1.3733, lon: 32.2903 },
  Tanzania: { lat: -6.369, lon: 34.8888 },
  "Democratic Republic of the Congo": { lat: -4.0383, lon: 21.7587 },
  "Republic of the Congo": { lat: -0.228, lon: 15.8277 },
  Chad: { lat: 15.4542, lon: 18.7322 },
  Niger: { lat: 17.6078, lon: 8.0817 },
  Mali: { lat: 17.5707, lon: -3.9962 },
  Mauritania: { lat: 21.0079, lon: -10.9408 },
  Senegal: { lat: 14.4974, lon: -14.4524 },
  Ghana: { lat: 7.9465, lon: -1.0232 },
  Nigeria: { lat: 9.082, lon: 8.6753 },
  Cameroon: { lat: 7.3697, lon: 12.3547 },
  Angola: { lat: -11.2027, lon: 17.8739 },
  Zambia: { lat: -13.1339, lon: 27.8493 },
  Zimbabwe: { lat: -19.0154, lon: 29.1549 },
  Botswana: { lat: -22.3285, lon: 24.6849 },
  Namibia: { lat: -22.9576, lon: 18.4904 },
  "South Africa": { lat: -30.5595, lon: 22.9375 },
  Madagascar: { lat: -18.7669, lon: 46.8691 },

  // Europe
  France: { lat: 46.2276, lon: 2.2137 },
  Germany: { lat: 51.1657, lon: 10.4515 },
  Italy: { lat: 41.8719, lon: 12.5674 },
  Spain: { lat: 40.4637, lon: -3.7492 },
  "United Kingdom": { lat: 55.3781, lon: -3.436 },
  Russia: { lat: 61.524, lon: 105.3188 },
  Poland: { lat: 51.9194, lon: 19.1451 },
  Ukraine: { lat: 48.3794, lon: 31.1656 },

  // Asia
  China: { lat: 35.8617, lon: 104.1954 },
  India: { lat: 20.5937, lon: 78.9629 },
  Japan: { lat: 36.2048, lon: 138.2529 },
  "South Korea": { lat: 35.9078, lon: 127.7669 },
  Thailand: { lat: 15.87, lon: 100.9925 },
  Vietnam: { lat: 14.0583, lon: 108.2772 },
  Indonesia: { lat: -0.7893, lon: 113.9213 },

  // North America
  "United States": { lat: 37.0902, lon: -95.7129 },
  Canada: { lat: 56.1304, lon: -106.3468 },
  Mexico: { lat: 23.6345, lon: -102.5528 },

  // South America
  Brazil: { lat: -14.235, lon: -51.9253 },
  Argentina: { lat: -38.4161, lon: -63.6167 },
  Chile: { lat: -35.6751, lon: -71.543 },
  Colombia: { lat: 4.5709, lon: -74.2973 },
  Peru: { lat: -9.19, lon: -75.0152 },

  // Australia/Oceania
  Australia: { lat: -25.2744, lon: 133.7751 },
  "New Zealand": { lat: -40.9006, lon: 174.886 },
}

const countryInfo: Record<string, { capital: string; description: string }> = {
  // Africa
  Morocco: {
    capital: "Rabat",
    description:
      "Morocco is a North African country known for its rich cultural heritage, stunning architecture, and diverse landscapes ranging from the Sahara Desert to the Atlas Mountains.",
  },
  Egypt: {
    capital: "Cairo",
    description:
      "Egypt is home to one of the world's oldest civilizations, famous for the ancient pyramids, the Sphinx, and the Nile River.",
  },
  Kenya: {
    capital: "Nairobi",
    description: "Kenya is known for its dramatic landscapes, wildlife reserves, and as the birthplace of humanity.",
  },
  "South Africa": {
    capital: "Pretoria",
    description:
      "South Africa is a diverse nation with 11 official languages, stunning coastlines, and incredible wildlife.",
  },
  Nigeria: {
    capital: "Abuja",
    description:
      "Nigeria is Africa's most populous country, known for its vibrant culture and Nollywood film industry.",
  },

  // Europe
  France: {
    capital: "Paris",
    description: "France is renowned for its art, cuisine, fashion, and the iconic Eiffel Tower in its capital city.",
  },
  Germany: {
    capital: "Berlin",
    description: "Germany is a major European power known for its engineering, automotive industry, and rich history.",
  },
  Italy: {
    capital: "Rome",
    description: "Italy is famous for its ancient Roman heritage, Renaissance art, and world-class cuisine.",
  },

  // Asia
  Japan: {
    capital: "Tokyo",
    description:
      "Japan blends ancient traditions with cutting-edge technology, known for anime, sushi, and cherry blossoms.",
  },
  China: {
    capital: "Beijing",
    description:
      "China has one of the world's oldest civilizations and is known for the Great Wall and rapid modernization.",
  },
  India: {
    capital: "New Delhi",
    description:
      "India is a vibrant democracy with diverse cultures, languages, and the birthplace of major religions.",
  },
}

const getWeatherDescription = (code: number): string => {
  if (code === 0) return "Clear sky"
  if (code <= 3) return "Partly cloudy"
  if (code <= 48) return "Foggy"
  if (code <= 67) return "Rainy"
  if (code <= 77) return "Snowy"
  if (code <= 82) return "Rain showers"
  if (code <= 86) return "Snow showers"
  return "Thunderstorm"
}

export function CountryModal({ country, onClose }: CountryModalProps) {
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [isLoadingWeather, setIsLoadingWeather] = useState(true)

  const continent = findCountryContinent(country) || "Unknown"

  const info = countryInfo[country] || {
    capital: "Capital City",
    description: `${country} is a beautiful nation with rich culture and heritage.`,
  }

  useEffect(() => {
    const fetchWeather = async () => {
      const coords = countryCoordinates[country]
      if (!coords) {
        setIsLoadingWeather(false)
        return
      }

      try {
        const response = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lon}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto`,
        )
        const data = await response.json()

        setWeather({
          temperature: Math.round(data.current.temperature_2m),
          weatherCode: data.current.weather_code,
          windSpeed: Math.round(data.current.wind_speed_10m),
          humidity: data.current.relative_humidity_2m,
        })
      } catch (error) {
        console.error("[v0] Failed to fetch weather:", error)
      } finally {
        setIsLoadingWeather(false)
      }
    }

    fetchWeather()
  }, [country])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={onClose} />

      {/* Modal content */}
      <div className="relative z-10 w-full max-w-3xl overflow-hidden rounded-3xl border border-white/20 bg-black/30 backdrop-blur-xl">
        {/* Close button */}
        <Button
          onClick={onClose}
          size="icon"
          variant="ghost"
          className="absolute right-4 top-4 z-20 text-white hover:bg-white/10"
        >
          <X className="h-5 w-5" />
        </Button>

        <div className="flex flex-col gap-6 p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center">
            {/* Mask image */}
            <div className="flex-shrink-0">
              <div className="relative h-48 w-48 overflow-hidden rounded-2xl bg-gradient-to-br from-cyan-500/10 to-blue-500/10">
                <Image
                  src="/images/06dbde68-d540-4a09-830b-9adc5d3a13c1-removebg-preview.png"
                  alt="Cultural Mask"
                  fill
                  className="object-contain"
                />
              </div>
            </div>

            {/* Country information */}
            <div className="flex-1 space-y-4">
              <div>
                <h2 className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-4xl font-bold text-transparent">
                  {country}
                </h2>
                <p className="mt-1 text-lg text-cyan-300">Capital: {info.capital}</p>
              </div>

              <p className="text-base leading-relaxed text-white/80">{info.description}</p>

              <div className="flex gap-2">
                <div className="flex items-center gap-2 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-500/20 px-4 py-2">
                  <Globe className="h-4 w-4 text-cyan-400" />
                  <span className="text-sm text-cyan-400">{continent.replace("_", " & ")}</span>
                </div>
              </div>
            </div>
          </div>

          {!isLoadingWeather && weather && (
            <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 p-6">
              <div className="mb-4 flex items-center gap-2">
                <Cloud className="h-5 w-5 text-cyan-400" />
                <h3 className="text-xl font-semibold text-white">Current Weather</h3>
              </div>

              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                <div className="flex items-center gap-3 rounded-xl bg-white/5 p-4">
                  <Thermometer className="h-6 w-6 text-orange-400" />
                  <div>
                    <p className="text-2xl font-bold text-white">{weather.temperature}°C</p>
                    <p className="text-sm text-white/60">Temperature</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl bg-white/5 p-4">
                  <Cloud className="h-6 w-6 text-blue-400" />
                  <div>
                    <p className="text-sm font-semibold text-white">{getWeatherDescription(weather.weatherCode)}</p>
                    <p className="text-sm text-white/60">Conditions</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl bg-white/5 p-4">
                  <Wind className="h-6 w-6 text-cyan-400" />
                  <div>
                    <p className="text-2xl font-bold text-white">{weather.windSpeed}</p>
                    <p className="text-sm text-white/60">km/h Wind</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl bg-white/5 p-4">
                  <Droplets className="h-6 w-6 text-purple-400" />
                  <div>
                    <p className="text-2xl font-bold text-white">{weather.humidity}%</p>
                    <p className="text-sm text-white/60">Humidity</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {isLoadingWeather && (
            <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 p-6">
              <div className="flex items-center justify-center gap-2">
                <Cloud className="h-5 w-5 animate-pulse text-cyan-400" />
                <p className="text-white/60">Loading weather data...</p>
              </div>
            </div>
          )}
        </div>

        {/* Decorative gradient border */}
        <div className="absolute inset-0 -z-10 rounded-3xl bg-gradient-to-br from-cyan-500/20 via-blue-500/20 to-purple-500/20 blur-xl" />
      </div>
    </div>
  )
}
