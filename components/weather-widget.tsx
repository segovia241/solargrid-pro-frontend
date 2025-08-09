"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Sun, Cloud, CloudRain, Wind, Droplets, Thermometer } from "lucide-react"
import type { WeatherData } from "@/types"

interface WeatherWidgetProps {
  weather: WeatherData
}

export function WeatherWidget({ weather }: WeatherWidgetProps) {
  const getWeatherIcon = (condition: string) => {
    switch (condition.toLowerCase()) {
      case "sunny":
        return Sun
      case "cloudy":
        return Cloud
      case "rainy":
        return CloudRain
      default:
        return Sun
    }
  }

  const WeatherIcon = getWeatherIcon(weather.condition)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <WeatherIcon className="w-5 h-5" />
          <span>Condiciones Meteorológicas</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Current Weather */}
          <div className="text-center">
            <WeatherIcon className="w-16 h-16 mx-auto mb-2 text-yellow-500" />
            <div className="text-3xl font-bold">{weather.temperature}°C</div>
            <div className="text-gray-600 capitalize">{weather.condition}</div>
            <div className="text-sm text-gray-500">{weather.location}</div>
          </div>

          {/* Weather Details */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center space-x-2">
              <Droplets className="w-4 h-4 text-blue-500" />
              <div>
                <div className="text-sm text-gray-600">Humedad</div>
                <div className="font-medium">{weather.humidity}%</div>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Wind className="w-4 h-4 text-gray-500" />
              <div>
                <div className="text-sm text-gray-600">Viento</div>
                <div className="font-medium">{weather.windSpeed} km/h</div>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Sun className="w-4 h-4 text-yellow-500" />
              <div>
                <div className="text-sm text-gray-600">Irradiancia</div>
                <div className="font-medium">{weather.solarIrradiance} W/m²</div>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Thermometer className="w-4 h-4 text-red-500" />
              <div>
                <div className="text-sm text-gray-600">Sensación</div>
                <div className="font-medium">{weather.feelsLike}°C</div>
              </div>
            </div>
          </div>

          {/* Forecast */}
          <div className="border-t pt-4">
            <h4 className="font-medium mb-3">Pronóstico 24h</h4>
            <div className="grid grid-cols-4 gap-2">
              {weather.forecast.map((item, index) => (
                <div key={index} className="text-center">
                  <div className="text-xs text-gray-500">{item.time}</div>
                  <Sun className="w-4 h-4 mx-auto my-1 text-yellow-500" />
                  <div className="text-sm font-medium">{item.temp}°</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
