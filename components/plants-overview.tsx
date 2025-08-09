"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  Search,
  Grid3X3,
  List,
  Filter,
  MoreVertical,
  Zap,
  AlertCircle,
  CheckCircle,
  Settings,
  Eye,
  TrendingUp,
  Activity,
} from "lucide-react"
import type { Plant } from "@/types"

interface PlantsOverviewProps {
  plants: Plant[]
  onPlantClick: (plant: Plant) => void
}

export function PlantsOverview({ plants, onPlantClick }: PlantsOverviewProps) {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<"all" | "online" | "offline" | "warning">("all")
  const [sortBy, setSortBy] = useState<"name" | "output" | "efficiency">("name")

  const filteredPlants = plants
    .filter((plant) => {
      const matchesSearch =
        plant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        plant.location.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesStatus = statusFilter === "all" || plant.status === statusFilter
      return matchesSearch && matchesStatus
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "output":
          return b.currentOutput - a.currentOutput
        case "efficiency":
          return b.efficiency - a.efficiency
        default:
          return a.name.localeCompare(b.name)
      }
    })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "online":
        return "border-green-500 bg-green-50"
      case "warning":
        return "border-yellow-500 bg-yellow-50"
      case "offline":
        return "border-red-500 bg-red-50"
      default:
        return "border-gray-200 bg-white"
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

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "online":
        return "default"
      case "warning":
        return "secondary"
      case "offline":
        return "destructive"
      default:
        return "outline"
    }
  }

  const getUtilizationColor = (utilization: number) => {
    if (utilization >= 80) return "bg-green-500"
    if (utilization >= 60) return "bg-yellow-500"
    return "bg-red-500"
  }

  const PlantCard = ({ plant }: { plant: Plant }) => {
    const StatusIcon = getStatusIcon(plant.status)
    const utilization = (plant.currentOutput / plant.capacity) * 100

    return (
      <Card
        className={`cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-105 border-l-4 ${getStatusColor(plant.status)}`}
        onClick={() => onPlantClick(plant)}
      >
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <StatusIcon
                className={`w-5 h-5 ${
                  plant.status === "online"
                    ? "text-green-500"
                    : plant.status === "warning"
                      ? "text-yellow-500"
                      : "text-red-500"
                }`}
              />
              <CardTitle className="text-lg font-semibold">{plant.name}</CardTitle>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" onClick={(e) => e.stopPropagation()}>
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem
                  onClick={(e) => {
                    e.stopPropagation()
                    onPlantClick(plant)
                  }}
                >
                  <Eye className="w-4 h-4 mr-2" />
                  Ver Detalles
                </DropdownMenuItem>
                <DropdownMenuItem onClick={(e) => e.stopPropagation()}>
                  <Settings className="w-4 h-4 mr-2" />
                  Configurar
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <p className="text-sm text-gray-600">{plant.location}</p>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Status Badge */}
          <div className="flex items-center justify-between">
            <Badge variant={getStatusBadgeVariant(plant.status)} className="capitalize">
              {plant.status}
            </Badge>
            <div className="flex items-center space-x-1 text-sm text-gray-500">
              <Activity className="w-3 h-3" />
              <span>Hace 2 min</span>
            </div>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-2xl font-bold text-gray-900 flex items-center">
                {plant.currentOutput.toFixed(1)}
                <span className="text-sm font-normal text-gray-500 ml-1">MW</span>
              </div>
              <div className="text-xs text-gray-500">Producción Actual</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900 flex items-center">
                {plant.efficiency.toFixed(1)}
                <span className="text-sm font-normal text-gray-500 ml-1">%</span>
              </div>
              <div className="text-xs text-gray-500">Eficiencia</div>
            </div>
          </div>

          {/* Capacity Bar */}
          <div>
            <div className="flex justify-between text-xs text-gray-500 mb-1">
              <span>Utilización</span>
              <span>{utilization.toFixed(1)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all duration-300 ${getUtilizationColor(utilization)}`}
                style={{ width: `${Math.min(utilization, 100)}%` }}
              />
            </div>
          </div>

          {/* Capacity Info */}
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Capacidad:</span>
            <span className="font-medium">{plant.capacity} MW</span>
          </div>
        </CardContent>
      </Card>
    )
  }

  const PlantListItem = ({ plant }: { plant: Plant }) => {
    const StatusIcon = getStatusIcon(plant.status)
    const utilization = (plant.currentOutput / plant.capacity) * 100

    return (
      <Card
        className={`cursor-pointer transition-all duration-200 hover:shadow-md border-l-4 ${getStatusColor(plant.status)}`}
        onClick={() => onPlantClick(plant)}
      >
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 flex-1">
              <StatusIcon
                className={`w-5 h-5 ${
                  plant.status === "online"
                    ? "text-green-500"
                    : plant.status === "warning"
                      ? "text-yellow-500"
                      : "text-red-500"
                }`}
              />

              <div className="flex-1">
                <h3 className="font-semibold text-lg">{plant.name}</h3>
                <p className="text-sm text-gray-600">{plant.location}</p>
              </div>

              <div className="text-center">
                <div className="text-xl font-bold text-gray-900">{plant.currentOutput.toFixed(1)} MW</div>
                <div className="text-xs text-gray-500">Producción</div>
              </div>

              <div className="text-center">
                <div className="text-xl font-bold text-gray-900">{plant.efficiency.toFixed(1)}%</div>
                <div className="text-xs text-gray-500">Eficiencia</div>
              </div>

              <div className="text-center min-w-[100px]">
                <div className="text-sm font-medium mb-1">{utilization.toFixed(1)}%</div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-300 ${getUtilizationColor(utilization)}`}
                    style={{ width: `${Math.min(utilization, 100)}%` }}
                  />
                </div>
              </div>

              <Badge variant={getStatusBadgeVariant(plant.status)} className="capitalize">
                {plant.status}
              </Badge>
            </div>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" onClick={(e) => e.stopPropagation()}>
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem
                  onClick={(e) => {
                    e.stopPropagation()
                    onPlantClick(plant)
                  }}
                >
                  <Eye className="w-4 h-4 mr-2" />
                  Ver Detalles
                </DropdownMenuItem>
                <DropdownMenuItem onClick={(e) => e.stopPropagation()}>
                  <Settings className="w-4 h-4 mr-2" />
                  Configurar
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center space-x-2">
            <Zap className="w-5 h-5" />
            <span>Plantas Solares</span>
            <Badge variant="outline">{filteredPlants.length}</Badge>
          </CardTitle>

          <div className="flex items-center space-x-2">
            {/* View Mode Toggle */}
            <div className="flex border rounded-lg">
              <Button
                variant={viewMode === "grid" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("grid")}
                className="rounded-r-none"
              >
                <Grid3X3 className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("list")}
                className="rounded-l-none"
              >
                <List className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        {/* Filters and Search */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Buscar plantas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="flex space-x-2">
            {/* Status Filter */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm">
                  <Filter className="w-4 h-4 mr-2" />
                  Estado: {statusFilter === "all" ? "Todos" : statusFilter}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => setStatusFilter("all")}>Todos</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setStatusFilter("online")}>Online</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setStatusFilter("warning")}>Warning</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setStatusFilter("offline")}>Offline</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Sort By */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Ordenar
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => setSortBy("name")}>Por Nombre</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortBy("output")}>Por Producción</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortBy("efficiency")}>Por Eficiencia</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Plants Display */}
        {filteredPlants.length === 0 ? (
          <div className="text-center py-12">
            <Zap className="w-12 h-12 mx-auto mb-4 text-gray-400" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No se encontraron plantas</h3>
            <p className="text-gray-500">
              {searchTerm || statusFilter !== "all"
                ? "Intenta ajustar los filtros de búsqueda"
                : "No hay plantas configuradas en el sistema"}
            </p>
          </div>
        ) : (
          <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-4"}>
            {filteredPlants.map((plant) =>
              viewMode === "grid" ? (
                <PlantCard key={plant.id} plant={plant} />
              ) : (
                <PlantListItem key={plant.id} plant={plant} />
              ),
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
