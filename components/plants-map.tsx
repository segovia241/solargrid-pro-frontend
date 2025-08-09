"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Zap, AlertCircle, CheckCircle } from "lucide-react"
import type { Plant } from "@/types"

interface PlantsMapProps {
  plants: Plant[]
  onPlantClick: (plant: Plant) => void
}

export function PlantsMap({ plants, onPlantClick }: PlantsMapProps) {
  const [selectedPlant, setSelectedPlant] = useState<string | null>(null)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "online":
        return "bg-green-500"
      case "warning":
        return "bg-yellow-500"
      case "offline":
        return "bg-red-500"
      default:
        return "bg-gray-500"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "online":
        return CheckCircle
      case "warning":
        return AlertCircle
      case "offline":
        return AlertCircle
      default:
        return AlertCircle
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <MapPin className="w-5 h-5" />
          <span>Mapa de Plantas Solares</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {/* Simplified map representation */}
        <div className="relative bg-gradient-to-br from-blue-50 to-green-50 rounded-lg p-6 min-h-[400px]">
          {plants.map((plant) => {
            const StatusIcon = getStatusIcon(plant.status)

            return (
              <div
                key={plant.id}
                className={`absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 ${
                  selectedPlant === plant.id ? "scale-110" : "hover:scale-105"
                } transition-transform`}
                style={{
                  left: `${plant.coordinates.lat * 10 + 20}%`,
                  top: `${plant.coordinates.lng * 8 + 30}%`,
                }}
                onClick={() => {
                  setSelectedPlant(plant.id)
                  onPlantClick(plant)
                }}
              >
                <div className="relative">
                  <div className={`w-4 h-4 rounded-full ${getStatusColor(plant.status)} animate-pulse`} />
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-white rounded-lg shadow-lg p-2 min-w-[120px] opacity-0 hover:opacity-100 transition-opacity">
                    <div className="text-xs font-medium">{plant.name}</div>
                    <div className="text-xs text-gray-500 flex items-center">
                      <Zap className="w-3 h-3 mr-1" />
                      {plant.currentOutput.toFixed(1)} MW
                    </div>
                    <div className="flex items-center mt-1">
                      <StatusIcon className="w-3 h-3 mr-1" />
                      <Badge variant={plant.status === "online" ? "default" : "destructive"} className="text-xs">
                        {plant.status}
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Plants List */}
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-2">
          {plants.map((plant) => {
            const StatusIcon = getStatusIcon(plant.status)

            return (
              <div
                key={plant.id}
                className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                  selectedPlant === plant.id ? "border-blue-500 bg-blue-50" : "border-gray-200 hover:border-gray-300"
                }`}
                onClick={() => {
                  setSelectedPlant(plant.id)
                  onPlantClick(plant)
                }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-sm">{plant.name}</div>
                    <div className="text-xs text-gray-500">{plant.location}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium">{plant.currentOutput.toFixed(1)} MW</div>
                    <div className="flex items-center justify-end">
                      <StatusIcon className="w-3 h-3 mr-1" />
                      <Badge variant={plant.status === "online" ? "default" : "destructive"} className="text-xs">
                        {plant.status}
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
