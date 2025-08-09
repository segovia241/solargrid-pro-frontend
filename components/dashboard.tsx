"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { MetricsPanel } from "@/components/metrics-panel"
import { PlantsOverview } from "@/components/plants-overview"
import { ProductionChart } from "@/components/production-chart"
import { AlertsPanel } from "@/components/alerts-panel"
import { WeatherWidget } from "@/components/weather-widget"
import { PlantDetailModal } from "@/components/plant-detail-modal"
import { useNotifications } from "@/contexts/notifications-context"
import { useToast } from "@/hooks/use-toast"
import { mockData } from "@/lib/mock-data"
import type { Plant } from "@/types"

export function Dashboard() {
  const [selectedPlant, setSelectedPlant] = useState<Plant | null>(null)
  const [realTimeData, setRealTimeData] = useState(mockData.realTimeMetrics)
  const { addNotification } = useNotifications()
  const { toast } = useToast()

  // Simulate real-time data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setRealTimeData((prev) => ({
        ...prev,
        currentProduction: prev.currentProduction + (Math.random() - 0.5) * 100,
        efficiency: Math.max(0, Math.min(100, prev.efficiency + (Math.random() - 0.5) * 2)),
      }))

      // Simulate random alerts
      if (Math.random() < 0.1) {
        // 10% chance every 3 seconds
        const alertTypes = [
          {
            title: "Eficiencia Baja Detectada",
            message: "La eficiencia de una planta ha caído por debajo del umbral",
            type: "alert" as const,
            severity: "warning" as const,
          },
          {
            title: "Temperatura Alta",
            message: "Temperatura de paneles superior a 65°C detectada",
            type: "alert" as const,
            severity: "critical" as const,
          },
          {
            title: "Mantenimiento Completado",
            message: "Limpieza de paneles completada exitosamente",
            type: "maintenance" as const,
            severity: "info" as const,
          },
        ]

        const randomAlert = alertTypes[Math.floor(Math.random() * alertTypes.length)]

        addNotification(randomAlert)

        // Show toast for critical alerts
        if (randomAlert.severity === "critical") {
          toast({
            title: randomAlert.title,
            description: randomAlert.message,
            variant: "destructive",
          })
        }
      }
    }, 3000)

    return () => clearInterval(interval)
  }, [addNotification, toast])

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* Metrics Overview */}
        <MetricsPanel metrics={realTimeData} />

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Plants Overview and Production Chart */}
          <div className="lg:col-span-2 space-y-6">
            <PlantsOverview plants={mockData.plants} onPlantClick={setSelectedPlant} />
            <ProductionChart data={mockData.productionHistory} />
          </div>

          {/* Right Column - Alerts and Weather */}
          <div className="space-y-6">
            <AlertsPanel alerts={mockData.alerts} />
            <WeatherWidget weather={mockData.weather} />
          </div>
        </div>
      </main>

      {/* Plant Detail Modal */}
      {selectedPlant && <PlantDetailModal plant={selectedPlant} onClose={() => setSelectedPlant(null)} />}
    </div>
  )
}
