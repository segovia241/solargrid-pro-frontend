"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Zap, AlertTriangle, Factory, Gauge } from "lucide-react"
import type { RealTimeMetrics } from "@/types"

interface MetricsPanelProps {
  metrics: RealTimeMetrics
}

export function MetricsPanel({ metrics }: MetricsPanelProps) {
  const metricCards = [
    {
      title: "Producción Total",
      value: `${metrics.totalProduction.toFixed(1)} MW`,
      change: "+12.5%",
      trend: "up",
      icon: Zap,
      color: "text-green-600",
    },
    {
      title: "Producción Actual",
      value: `${metrics.currentProduction.toFixed(1)} MW`,
      change: "+5.2%",
      trend: "up",
      icon: TrendingUp,
      color: "text-blue-600",
    },
    {
      title: "Eficiencia Promedio",
      value: `${metrics.efficiency.toFixed(1)}%`,
      change: "-2.1%",
      trend: "down",
      icon: Gauge,
      color: "text-orange-600",
    },
    {
      title: "Plantas Conectadas",
      value: `${metrics.connectedPlants}/${metrics.totalPlants}`,
      change: "100%",
      trend: "up",
      icon: Factory,
      color: "text-purple-600",
    },
    {
      title: "Alertas Activas",
      value: metrics.activeAlerts.toString(),
      change: "-15%",
      trend: "down",
      icon: AlertTriangle,
      color: "text-red-600",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
      {metricCards.map((metric, index) => {
        const Icon = metric.icon
        const TrendIcon = metric.trend === "up" ? TrendingUp : TrendingDown

        return (
          <Card key={index} className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">{metric.title}</CardTitle>
              <Icon className={`w-4 h-4 ${metric.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{metric.value}</div>
              <div className="flex items-center text-xs text-gray-500 mt-1">
                <TrendIcon className={`w-3 h-3 mr-1 ${metric.trend === "up" ? "text-green-500" : "text-red-500"}`} />
                <span className={metric.trend === "up" ? "text-green-600" : "text-red-600"}>{metric.change}</span>
                <span className="ml-1">vs mes anterior</span>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
