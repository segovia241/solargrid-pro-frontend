"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, User, Wrench, CheckCircle, Clock } from "lucide-react"

interface MaintenanceHistoryProps {
  plantId: string
}

interface MaintenanceRecord {
  id: string
  date: string
  type: "preventivo" | "correctivo" | "emergencia"
  status: "completado" | "en_progreso" | "programado"
  title: string
  description: string
  technician: string
  duration: string
  cost?: number
  components: string[]
}

export function MaintenanceHistory({ plantId }: MaintenanceHistoryProps) {
  const [filter, setFilter] = useState<"all" | "preventivo" | "correctivo" | "emergencia">("all")

  // Mock maintenance data
  const maintenanceRecords: MaintenanceRecord[] = [
    {
      id: "M001",
      date: "2024-01-15",
      type: "preventivo",
      status: "completado",
      title: "Limpieza de Paneles Sección A",
      description: "Limpieza completa de paneles solares y revisión de conexiones",
      technician: "Juan Pérez",
      duration: "4 horas",
      cost: 1200,
      components: ["Paneles A1-A10", "Conexiones", "Inversores"],
    },
    {
      id: "M002",
      date: "2024-01-12",
      type: "correctivo",
      status: "completado",
      title: "Reemplazo de Inversor B2",
      description: "Reemplazo de inversor defectuoso en sección B",
      technician: "María García",
      duration: "6 horas",
      cost: 3500,
      components: ["Inversor B2", "Cableado"],
    },
    {
      id: "M003",
      date: "2024-01-18",
      type: "preventivo",
      status: "programado",
      title: "Inspección Trimestral",
      description: "Inspección general de toda la planta solar",
      technician: "Carlos López",
      duration: "8 horas",
      components: ["Todos los componentes"],
    },
    {
      id: "M004",
      date: "2024-01-10",
      type: "emergencia",
      status: "completado",
      title: "Reparación Urgente Sección C",
      description: "Reparación de daños por tormenta eléctrica",
      technician: "Ana Martínez",
      duration: "12 horas",
      cost: 5200,
      components: ["Paneles C5-C8", "Sistema de protección"],
    },
  ]

  const filteredRecords = maintenanceRecords.filter((record) => filter === "all" || record.type === filter)

  const getTypeColor = (type: string) => {
    switch (type) {
      case "preventivo":
        return "default"
      case "correctivo":
        return "secondary"
      case "emergencia":
        return "destructive"
      default:
        return "default"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completado":
        return "default"
      case "en_progreso":
        return "secondary"
      case "programado":
        return "outline"
      default:
        return "default"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completado":
        return CheckCircle
      case "en_progreso":
        return Clock
      case "programado":
        return Calendar
      default:
        return Clock
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center space-x-2">
            <Wrench className="w-5 h-5" />
            <span>Historial de Mantenimiento</span>
          </CardTitle>
          <Button variant="outline" size="sm">
            <Calendar className="w-4 h-4 mr-2" />
            Programar
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {/* Filter Buttons */}
        <div className="flex space-x-2 mb-6">
          {["all", "preventivo", "correctivo", "emergencia"].map((filterType) => (
            <Button
              key={filterType}
              variant={filter === filterType ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter(filterType as any)}
            >
              {filterType === "all" ? "Todos" : filterType}
            </Button>
          ))}
        </div>

        {/* Maintenance Records */}
        <div className="space-y-4">
          {filteredRecords.map((record) => {
            const StatusIcon = getStatusIcon(record.status)

            return (
              <div key={record.id} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="font-medium">{record.title}</h3>
                      <Badge variant={getTypeColor(record.type)}>{record.type}</Badge>
                      <div className="flex items-center space-x-1">
                        <StatusIcon className="w-4 h-4" />
                        <Badge variant={getStatusColor(record.status)}>{record.status.replace("_", " ")}</Badge>
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm mb-3">{record.description}</p>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <span>{new Date(record.date).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <User className="w-4 h-4 text-gray-400" />
                        <span>{record.technician}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4 text-gray-400" />
                        <span>{record.duration}</span>
                      </div>
                      {record.cost && (
                        <div className="flex items-center space-x-2">
                          <span className="text-gray-400">$</span>
                          <span>${record.cost.toLocaleString()}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Components */}
                <div className="border-t pt-3">
                  <div className="text-sm text-gray-600 mb-2">Componentes afectados:</div>
                  <div className="flex flex-wrap gap-2">
                    {record.components.map((component, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {component}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {filteredRecords.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <Wrench className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No hay registros de mantenimiento {filter !== "all" ? `de tipo ${filter}` : ""}</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
