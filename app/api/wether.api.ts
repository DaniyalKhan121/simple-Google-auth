export type WeatherCity = {
  name: string;
  country: string;
  admin1?: string;
  latitude: number;
  longitude: number;
  timezone?: string;
};

export type WeatherHourlyPoint = {
  time: string;
  temperature: number;
};

export type PakistanWeatherReport = {
  city: WeatherCity;
  hourly: WeatherHourlyPoint[];
};

type GeocodingResponse = {
  results?: Array<{
    name: string;
    country: string;
    admin1?: string;
    latitude: number;
    longitude: number;
    timezone?: string;
  }>;
};

type ForecastResponse = {
  hourly?: {
    time?: string[];
    temperature_2m?: number[];
  };
};

const GEO_URL = "https://geocoding-api.open-meteo.com/v1/search";
const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";

export async function fetchPakistanWeather(cityName: string): Promise<PakistanWeatherReport> {
  const normalizedCity = cityName.trim();

  if (!normalizedCity) {
    throw new Error("Please enter a city name.");
  }

  const geocodeUrl = new URL(GEO_URL);
  geocodeUrl.searchParams.set("name", normalizedCity);
  geocodeUrl.searchParams.set("country_code", "PK");
  geocodeUrl.searchParams.set("count", "5");
  geocodeUrl.searchParams.set("language", "en");
  geocodeUrl.searchParams.set("format", "json");

  const geocodingResponse = await fetch(geocodeUrl.toString(), {
    cache: "no-store",
  });

  if (!geocodingResponse.ok) {
    throw new Error("Unable to look up the city.");
  }

  const geocodingData = (await geocodingResponse.json()) as GeocodingResponse;
  const city =
    geocodingData.results?.find((location) => location.country === "Pakistan") ??
    geocodingData.results?.[0];

  if (!city) {
    throw new Error(`No city found for \"${normalizedCity}\" in Pakistan.`);
  }

  const forecastUrl = new URL(FORECAST_URL);
  forecastUrl.searchParams.set("latitude", String(city.latitude));
  forecastUrl.searchParams.set("longitude", String(city.longitude));
  forecastUrl.searchParams.set("hourly", "temperature_2m");
  forecastUrl.searchParams.set("forecast_days", "1");
  forecastUrl.searchParams.set("timezone", city.timezone ?? "auto");

  const forecastResponse = await fetch(forecastUrl.toString(), {
    cache: "no-store",
  });

  if (!forecastResponse.ok) {
    throw new Error("Unable to load the weather forecast.");
  }

  const forecastData = (await forecastResponse.json()) as ForecastResponse;
  const times = forecastData.hourly?.time ?? [];
  const temperatures = forecastData.hourly?.temperature_2m ?? [];

  const hourly = times.slice(0, 12).map((time, index) => ({
    time,
    temperature: temperatures[index] ?? temperatures[0] ?? 0,
  }));

  return {
    city: {
      name: city.name,
      country: city.country,
      admin1: city.admin1,
      latitude: city.latitude,
      longitude: city.longitude,
      timezone: city.timezone,
    },
    hourly,
  };
}
