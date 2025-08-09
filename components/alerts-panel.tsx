"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, CheckCircle, Clock, Filter } from "lucide-react"
import type { Alert } from "@/types"

interface AlertsPanelProps {
  alerts: Alert[]
}

export function AlertsPanel({ alerts }: AlertsPanelProps) {
  const [filter, setFilter] = useState<"all" | "critical" | "warning" | "info">("all")

  const filteredAlerts = alerts.filter((alert) => filter === "all" || alert.severity === filter)

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "destructive"
      case "warning":
        return "secondary"
      case "info":
        return "default"
      default:
        return "default"
    }
  }

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "critical":
        return AlertTriangle
      case "warning":
        return AlertTriangle
      case "info":
        return CheckCircle
      default:
        return AlertTriangle
    }
  }

  const acknowledgeAlert = (alertId: string) => {
    // In a real app, this would call the API
    console.log("Acknowledging alert:", alertId)
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center space-x-2">
            <AlertTriangle className="w-5 h-5" />
            <span>Alertas Activas</span>
            <Badge variant="destructive">{filteredAlerts.length}</Badge>
          </CardTitle>
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4 mr-2" />
            Filtros
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {/* Filter Buttons */}
        <div className="flex space-x-2 mb-4">
          {["all", "critical", "warning", "info"].map((filterType) => (
            <Button
              key={filterType}
              variant={filter === filterType ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter(filterType as any)}
            >
              {filterType === "all" ? "Todas" : filterType}
            </Button>
          ))}
        </div>

        {/* Alerts List */}
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {filteredAlerts.map((alert) => {
            const SeverityIcon = getSeverityIcon(alert.severity)

            return (
              <div key={alert.id} className="p-3 border rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <SeverityIcon
                      className={`w-5 h-5 mt-0.5 ${
                        alert.severity === "critical"
                          ? "text-red-500"
                          : alert.severity === "warning"
                            ? "text-yellow-500"
                            : "text-blue-500"
                      }`}
                    />
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h4 className="font-medium text-sm">{alert.title}</h4>
                        <Badge variant={getSeverityColor(alert.severity)} className="text-xs">
                          {alert.severity}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{alert.message}</p>
                      <div className="flex items-center text-xs text-gray-500 space-x-4">
                        <span className="flex items-center">
                          <Clock className="w-3 h-3 mr-1" />
                          {new Date(alert.timestamp).toLocaleString()}
                        </span>
                        <span>{alert.plant}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    {!alert.acknowledged && (
                      <Button variant="outline" size="sm" onClick={() => acknowledgeAlert(alert.id)}>
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Reconocer
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {filteredAlerts.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <AlertTriangle className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No hay alertas {filter !== "all" ? `de tipo ${filter}` : ""}</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
