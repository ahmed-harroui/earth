// Continent bounds in texture coordinates (x, y in pixels on 3840x1536 texture)
export const continentBounds = {
  Africa: {
    x_min: 1500,
    y_min: 450,
    x_max: 2450,
    y_max: 1200,
  },
  Europe: {
    x_min: 1500,
    y_min: 200,
    x_max: 2300,
    y_max: 500,
  },
  Asia: {
    x_min: 2250,
    y_min: 100,
    x_max: 3800,
    y_max: 900,
  },
  NorthAmerica: {
    x_min: 150,
    y_min: 150,
    x_max: 1400,
    y_max: 780,
  },
  SouthAmerica: {
    x_min: 700,
    y_min: 700,
    x_max: 1350,
    y_max: 1500,
  },
  Australia: {
    x_min: 2850,
    y_min: 900,
    x_max: 3500,
    y_max: 1400,
  },
  Antarctica: {
    x_min: 0,
    y_min: 1250,
    x_max: 3840,
    y_max: 1536,
  },
}

// Countries grouped by continent
export const continentCountries = {
  Africa: [
    "Algeria",
    "Angola",
    "Benin",
    "Botswana",
    "Burkina Faso",
    "Burundi",
    "Cabo Verde",
    "Cameroon",
    "Central African Republic",
    "Chad",
    "Comoros",
    "Democratic Republic of the Congo",
    "Republic of the Congo",
    "Djibouti",
    "Egypt",
    "Equatorial Guinea",
    "Eritrea",
    "Eswatini",
    "Ethiopia",
    "Gabon",
    "Gambia",
    "Ghana",
    "Guinea",
    "Guinea-Bissau",
    "Ivory Coast",
    "Kenya",
    "Lesotho",
    "Liberia",
    "Libya",
    "Madagascar",
    "Malawi",
    "Mali",
    "Mauritania",
    "Mauritius",
    "Morocco",
    "Mozambique",
    "Namibia",
    "Niger",
    "Nigeria",
    "Rwanda",
    "Sao Tome and Principe",
    "Senegal",
    "Seychelles",
    "Sierra Leone",
    "Somalia",
    "South Africa",
    "South Sudan",
    "Sudan",
    "Tanzania",
    "Togo",
    "Tunisia",
    "Uganda",
    "Zambia",
    "Zimbabwe",
  ],
  Europe: [
    "Albania",
    "Andorra",
    "Armenia",
    "Austria",
    "Azerbaijan",
    "Belarus",
    "Belgium",
    "Bosnia and Herzegovina",
    "Bulgaria",
    "Croatia",
    "Cyprus",
    "Czech Republic",
    "Denmark",
    "Estonia",
    "Finland",
    "France",
    "Georgia",
    "Germany",
    "Greece",
    "Hungary",
    "Iceland",
    "Ireland",
    "Italy",
    "Kazakhstan",
    "Kosovo",
    "Latvia",
    "Liechtenstein",
    "Lithuania",
    "Luxembourg",
    "Malta",
    "Moldova",
    "Monaco",
    "Montenegro",
    "Netherlands",
    "North Macedonia",
    "Norway",
    "Poland",
    "Portugal",
    "Romania",
    "Russia",
    "San Marino",
    "Serbia",
    "Slovakia",
    "Slovenia",
    "Spain",
    "Sweden",
    "Switzerland",
    "Turkey",
    "Ukraine",
    "United Kingdom",
    "Vatican City",
  ],
  Asia: [
    "Afghanistan",
    "Armenia",
    "Azerbaijan",
    "Bahrain",
    "Bangladesh",
    "Bhutan",
    "Brunei",
    "Cambodia",
    "China",
    "Cyprus",
    "Georgia",
    "India",
    "Indonesia",
    "Iran",
    "Iraq",
    "Israel",
    "Japan",
    "Jordan",
    "Kazakhstan",
    "Kuwait",
    "Kyrgyzstan",
    "Laos",
    "Lebanon",
    "Malaysia",
    "Maldives",
    "Mongolia",
    "Myanmar",
    "Nepal",
    "North Korea",
    "Oman",
    "Pakistan",
    "Palestine",
    "Philippines",
    "Qatar",
    "Saudi Arabia",
    "Singapore",
    "South Korea",
    "Sri Lanka",
    "Syria",
    "Taiwan",
    "Tajikistan",
    "Thailand",
    "Timor-Leste",
    "Turkey",
    "Turkmenistan",
    "United Arab Emirates",
    "Uzbekistan",
    "Vietnam",
    "Yemen",
  ],
  NorthAmerica: [
    "Antigua and Barbuda",
    "Bahamas",
    "Barbados",
    "Belize",
    "Canada",
    "Costa Rica",
    "Cuba",
    "Dominica",
    "Dominican Republic",
    "El Salvador",
    "Grenada",
    "Guatemala",
    "Haiti",
    "Honduras",
    "Jamaica",
    "Mexico",
    "Nicaragua",
    "Panama",
    "Saint Kitts and Nevis",
    "Saint Lucia",
    "Saint Vincent and the Grenadines",
    "Trinidad and Tobago",
    "United States",
  ],
  SouthAmerica: [
    "Argentina",
    "Bolivia",
    "Brazil",
    "Chile",
    "Colombia",
    "Ecuador",
    "Guyana",
    "Paraguay",
    "Peru",
    "Suriname",
    "Uruguay",
    "Venezuela",
  ],
  Australia_Oceania: [
    "Australia",
    "Fiji",
    "Kiribati",
    "Marshall Islands",
    "Micronesia",
    "Nauru",
    "New Zealand",
    "Palau",
    "Papua New Guinea",
    "Samoa",
    "Solomon Islands",
    "Tonga",
    "Tuvalu",
    "Vanuatu",
  ],
  Antarctica: [],
}

// Function to find which continent a country belongs to
export function findCountryContinent(countryName: string): string | null {
  for (const [continent, countries] of Object.entries(continentCountries)) {
    if (countries.some((c) => c.toLowerCase() === countryName.toLowerCase())) {
      return continent
    }
  }
  return null
}

// Convert texture pixel coordinates to sphere rotation (longitude, latitude)
// Texture dimensions: 3840 x 1536 pixels (equirectangular projection)
export function pixelToRotation(x: number, y: number): { x: number; y: number } {
  // Convert pixel coordinates to normalized coordinates (0 to 1)
  const normalizedX = x / 3840
  const normalizedY = y / 1536

  // Longitude: 0 to 2π, then shift to center Africa properly
  // For equirectangular projection: longitude 0 is at texture x=0
  // Africa is around x=1975, which is roughly at longitude 0 (prime meridian)
  const longitude = normalizedX * 2 * Math.PI - Math.PI

  // Latitude: π/2 to -π/2 (from north to south pole)
  const latitude = (0.5 - normalizedY) * Math.PI

  return {
    x: latitude,
    y: longitude,
  }
}

// Get the center coordinates of a continent
export function getContinentCenter(continent: string): { x: number; y: number } | null {
  const bounds = continentBounds[continent as keyof typeof continentBounds]
  if (!bounds) return null

  // Calculate center point
  const centerX = (bounds.x_min + bounds.x_max) / 2
  const centerY = (bounds.y_min + bounds.y_max) / 2

  // Convert to rotation coordinates
  return pixelToRotation(centerX, centerY)
}

// Get all countries as a flat list for autocomplete
export function getAllCountries(): string[] {
  return Object.values(continentCountries).flat()
}
