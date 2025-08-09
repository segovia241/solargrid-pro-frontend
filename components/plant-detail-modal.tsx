"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, AlertCircle, CheckCircle, X } from "lucide-react"
import type { Plant } from "@/types"
import { AdvancedCharts } from "@/components/advanced-charts"
import { SensorsList } from "@/components/sensors-list"
import { MaintenanceHistory } from "@/components/maintenance-history"

interface PlantDetailModalProps {
  plant: Plant
  onClose: () => void
}

export function PlantDetailModal({ plant, onClose }: PlantDetailModalProps) {
  const [activeTab, setActiveTab] = useState("overview")

  const getStatusColor = (status: string) => {
    switch (status) {
      case "online":
        return "default"
      case "warning":
        return "secondary"
      case "offline":
        return "destructive"
      default:
        return "default"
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

  const StatusIcon = getStatusIcon(plant.status)

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="flex items-center space-x-3">
              <div>
                <h2 className="text-2xl font-bold">{plant.name}</h2>
                <div className="flex items-center space-x-2 mt-1">
                  <MapPin className="w-4 h-4 text-gray-500" />
                  <span className="text-gray-600">{plant.location}</span>
                  <StatusIcon className="w-4 h-4 ml-2" />
                  <Badge variant={getStatusColor(plant.status)}>{plant.status}</Badge>
                </div>
              </div>
            </DialogTitle>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Resumen</TabsTrigger>
            <TabsTrigger value="charts">Gráficos</TabsTrigger>
            <TabsTrigger value="sensors">Sensores</TabsTrigger>
            <TabsTrigger value="maintenance">Mantenimiento</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* General Information */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Información General</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Capacidad Instalada:</span>
                    <span className="font-medium">{plant.capacity} MW</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Fecha de Instalación:</span>
                    <span className="font-medium">{plant.installationDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Tipo de Paneles:</span>
                    <span className="font-medium">Monocristalino</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Número de Paneles:</span>
                    <span className="font-medium">2,500</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Estado Operativo</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Producción Actual:</span>
                    <span className="font-medium text-green-600">{plant.currentOutput.toFixed(1)} MW</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Eficiencia:</span>
                    <span className="font-medium">{plant.efficiency.toFixed(1)}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Última Actualización:</span>
                    <span className="font-medium">Hace 2 min</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Tiempo Activo:</span>
                    <span className="font-medium">99.8%</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Métricas de Rendimiento</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Producción Diaria:</span>
                    <span className="font-medium">45.2 MWh</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Producción Mensual:</span>
                    <span className="font-medium">1,356 MWh</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Producción Anual:</span>
                    <span className="font-medium">16,275 MWh</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Factor de Capacidad:</span>
                    <span className="font-medium">23.5%</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Layout de Paneles */}
            <Card>
              <CardHeader>
                <CardTitle>Layout de Paneles</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-10 gap-1 p-4 bg-green-50 rounded-lg">
                  {Array.from({ length: 50 }, (_, i) => (
                    <div
                      key={i}
                      className={`w-6 h-4 rounded-sm ${Math.random() > 0.1 ? "bg-blue-500" : "bg-red-500"}`}
                      title={`Panel ${i + 1}`}
                    />
                  ))}
                </div>
                <div className="flex items-center justify-center space-x-6 mt-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-3 bg-blue-500 rounded-sm" />
                    <span>Operativo</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-3 bg-red-500 rounded-sm" />
                    <span>Falla</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="charts">
            <AdvancedCharts plantId={plant.id} />
          </TabsContent>

          <TabsContent value="sensors">
            <SensorsList plantId={plant.id} />
          </TabsContent>

          <TabsContent value="maintenance">
            <MaintenanceHistory plantId={plant.id} />
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}
