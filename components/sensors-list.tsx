"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, Download, Settings, AlertCircle, CheckCircle } from "lucide-react"

interface SensorsListProps {
  plantId: string
}

interface Sensor {
  id: string
  name: string
  type: string
  status: "online" | "offline" | "warning"
  lastReading: string
  value: number
  unit: string
  location: string
}

export function SensorsList({ plantId }: SensorsListProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<"all" | "online" | "offline" | "warning">("all")

  // Mock sensor data
  const sensors: Sensor[] = [
    {
      id: "S001",
      name: "Panel de Potencia A1",
      type: "Potencia",
      status: "online",
      lastReading: "2024-01-15 14:30:00",
      value: 2.5,
      unit: "kW",
      location: "Sección A - Fila 1",
    },
    {
      id: "S002",
      name: "Sensor de Temperatura A1",
      type: "Temperatura",
      status: "online",
      lastReading: "2024-01-15 14:30:00",
      value: 45.2,
      unit: "°C",
      location: "Sección A - Fila 1",
    },
    {
      id: "S003",
      name: "Medidor de Voltaje A2",
      type: "Voltaje",
      status: "warning",
      lastReading: "2024-01-15 14:25:00",
      value: 220.5,
      unit: "V",
      location: "Sección A - Fila 2",
    },
    {
      id: "S004",
      name: "Sensor de Corriente B1",
      type: "Corriente",
      status: "offline",
      lastReading: "2024-01-15 13:45:00",
      value: 0,
      unit: "A",
      location: "Sección B - Fila 1",
    },
    {
      id: "S005",
      name: "Irradiancia Solar C1",
      type: "Irradiancia",
      status: "online",
      lastReading: "2024-01-15 14:30:00",
      value: 850,
      unit: "W/m²",
      location: "Sección C - Fila 1",
    },
  ]

  const filteredSensors = sensors.filter((sensor) => {
    const matchesSearch =
      sensor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sensor.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sensor.location.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || sensor.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "online":
        return CheckCircle
      case "offline":
        return AlertCircle
      case "warning":
        return AlertCircle
      default:
        return AlertCircle
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "online":
        return "default"
      case "offline":
        return "destructive"
      case "warning":
        return "secondary"
      default:
        return "default"
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Lista de Sensores</CardTitle>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Exportar
            </Button>
            <Button variant="outline" size="sm">
              <Settings className="w-4 h-4 mr-2" />
              Configurar
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {/* Search and Filter Controls */}
        <div className="flex items-center space-x-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Buscar sensores..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex space-x-2">
            {["all", "online", "warning", "offline"].map((status) => (
              <Button
                key={status}
                variant={statusFilter === status ? "default" : "outline"}
                size="sm"
                onClick={() => setStatusFilter(status as any)}
              >
                {status === "all" ? "Todos" : status}
              </Button>
            ))}
          </div>
        </div>

        {/* Sensors Table */}
        <div className="border rounded-lg">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Sensor</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead>Última Lectura</TableHead>
                <TableHead>Valor Actual</TableHead>
                <TableHead>Ubicación</TableHead>
                <TableHead>Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSensors.map((sensor) => {
                const StatusIcon = getStatusIcon(sensor.status)

                return (
                  <TableRow key={sensor.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{sensor.name}</div>
                        <div className="text-sm text-gray-500">{sensor.id}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{sensor.type}</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <StatusIcon className="w-4 h-4" />
                        <Badge variant={getStatusColor(sensor.status)}>{sensor.status}</Badge>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm">{new Date(sensor.lastReading).toLocaleString()}</TableCell>
                    <TableCell>
                      <span className="font-medium">
                        {sensor.value} {sensor.unit}
                      </span>
                    </TableCell>
                    <TableCell className="text-sm">{sensor.location}</TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm">
                          Ver
                        </Button>
                        <Button variant="outline" size="sm">
                          Config
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </div>

        {filteredSensors.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <AlertCircle className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No se encontraron sensores que coincidan con los filtros</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
