"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Settings, AlertTriangle, Wrench, Wifi, Save, Plus, Trash2, Eye, EyeOff } from "lucide-react"
import type { SystemConfig, AlertThresholds, MaintenanceWindow, IntegrationSettings } from "@/types"

interface SystemSettingsProps {
  open: boolean
  onClose: () => void
}

// Mock system configuration
const mockSystemConfig: SystemConfig = {
  alertThresholds: {
    lowEfficiency: 75,
    highTemperature: 60,
    lowPower: 10,
    communicationTimeout: 5,
  },
  maintenanceWindows: [
    {
      id: "mw1",
      plantId: "1",
      startTime: "08:00",
      endTime: "12:00",
      type: "preventivo",
      description: "Limpieza semanal de paneles",
      recurring: true,
    },
    {
      id: "mw2",
      plantId: "2",
      startTime: "14:00",
      endTime: "16:00",
      type: "correctivo",
      description: "Reemplazo de inversor",
      recurring: false,
    },
  ],
  integrations: {
    weatherApi: {
      enabled: true,
      apiKey: "sk-weather-api-key-hidden",
      updateInterval: 300,
    },
    scada: {
      enabled: false,
      endpoint: "tcp://192.168.1.100:502",
      protocol: "modbus",
    },
  },
}

export function SystemSettings({ open, onClose }: SystemSettingsProps) {
  const [config, setConfig] = useState<SystemConfig>(mockSystemConfig)
  const [hasChanges, setHasChanges] = useState(false)
  const [showApiKey, setShowApiKey] = useState(false)

  const handleSave = () => {
    // In real app: await apiClient.updateSystemConfig(config)
    console.log("Saving system config:", config)
    setHasChanges(false)
  }

  const updateConfig = (updates: Partial<SystemConfig>) => {
    setConfig((prev) => ({ ...prev, ...updates }))
    setHasChanges(true)
  }

  const updateAlertThresholds = (updates: Partial<AlertThresholds>) => {
    updateConfig({
      alertThresholds: { ...config.alertThresholds, ...updates },
    })
  }

  const updateIntegrations = (updates: Partial<IntegrationSettings>) => {
    updateConfig({
      integrations: { ...config.integrations, ...updates },
    })
  }

  const addMaintenanceWindow = () => {
    const newWindow: MaintenanceWindow = {
      id: `mw${Date.now()}`,
      plantId: "1",
      startTime: "09:00",
      endTime: "17:00",
      type: "preventivo",
      description: "Nueva ventana de mantenimiento",
      recurring: false,
    }

    updateConfig({
      maintenanceWindows: [...config.maintenanceWindows, newWindow],
    })
  }

  const removeMaintenanceWindow = (id: string) => {
    updateConfig({
      maintenanceWindows: config.maintenanceWindows.filter((mw) => mw.id !== id),
    })
  }

  const updateMaintenanceWindow = (id: string, updates: Partial<MaintenanceWindow>) => {
    updateConfig({
      maintenanceWindows: config.maintenanceWindows.map((mw) => (mw.id === id ? { ...mw, ...updates } : mw)),
    })
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Settings className="w-5 h-5" />
            <span>Configuración del Sistema</span>
          </DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="alerts" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="alerts">Alertas</TabsTrigger>
            <TabsTrigger value="maintenance">Mantenimiento</TabsTrigger>
            <TabsTrigger value="integrations">Integraciones</TabsTrigger>
          </TabsList>

          <TabsContent value="alerts" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Umbrales de Alertas</span>
                </CardTitle>
                <CardDescription>Configura los valores que disparan alertas automáticas</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="lowEfficiency">Eficiencia Baja (%)</Label>
                    <Input
                      id="lowEfficiency"
                      type="number"
                      min="0"
                      max="100"
                      value={config.alertThresholds.lowEfficiency}
                      onChange={(e) =>
                        updateAlertThresholds({
                          lowEfficiency: Number.parseFloat(e.target.value),
                        })
                      }
                    />
                    <p className="text-xs text-gray-500">Alerta cuando la eficiencia esté por debajo de este valor</p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="highTemperature">Temperatura Alta (°C)</Label>
                    <Input
                      id="highTemperature"
                      type="number"
                      min="0"
                      max="100"
                      value={config.alertThresholds.highTemperature}
                      onChange={(e) =>
                        updateAlertThresholds({
                          highTemperature: Number.parseFloat(e.target.value),
                        })
                      }
                    />
                    <p className="text-xs text-gray-500">Alerta cuando la temperatura supere este valor</p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="lowPower">Potencia Baja (%)</Label>
                    <Input
                      id="lowPower"
                      type="number"
                      min="0"
                      max="100"
                      value={config.alertThresholds.lowPower}
                      onChange={(e) =>
                        updateAlertThresholds({
                          lowPower: Number.parseFloat(e.target.value),
                        })
                      }
                    />
                    <p className="text-xs text-gray-500">
                      Alerta cuando la potencia esté por debajo del % de capacidad
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="communicationTimeout">Timeout de Comunicación (min)</Label>
                    <Input
                      id="communicationTimeout"
                      type="number"
                      min="1"
                      max="60"
                      value={config.alertThresholds.communicationTimeout}
                      onChange={(e) =>
                        updateAlertThresholds({
                          communicationTimeout: Number.parseFloat(e.target.value),
                        })
                      }
                    />
                    <p className="text-xs text-gray-500">Alerta cuando un sensor no envíe datos por este tiempo</p>
                  </div>
                </div>

                <Alert>
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    Los cambios en los umbrales se aplicarán inmediatamente a todas las plantas. Las alertas existentes
                    no se verán afectadas.
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="maintenance" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center space-x-2">
                      <Wrench className="w-4 h-4" />
                      <span>Ventanas de Mantenimiento</span>
                    </CardTitle>
                    <CardDescription>Configura horarios de mantenimiento para evitar alertas falsas</CardDescription>
                  </div>
                  <Button onClick={addMaintenanceWindow}>
                    <Plus className="w-4 h-4 mr-2" />
                    Agregar Ventana
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {config.maintenanceWindows.map((window) => (
                    <div key={window.id} className="p-4 border rounded-lg">
                      <div className="grid grid-cols-4 gap-4 items-end">
                        <div className="space-y-2">
                          <Label>Planta</Label>
                          <Select
                            value={window.plantId}
                            onValueChange={(value) => updateMaintenanceWindow(window.id, { plantId: value })}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="1">Planta Solar Norte</SelectItem>
                              <SelectItem value="2">Planta Solar Sur</SelectItem>
                              <SelectItem value="3">Planta Solar Este</SelectItem>
                              <SelectItem value="4">Planta Solar Oeste</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label>Hora Inicio</Label>
                          <Input
                            type="time"
                            value={window.startTime}
                            onChange={(e) => updateMaintenanceWindow(window.id, { startTime: e.target.value })}
                          />
                        </div>

                        <div className="space-y-2">
                          <Label>Hora Fin</Label>
                          <Input
                            type="time"
                            value={window.endTime}
                            onChange={(e) => updateMaintenanceWindow(window.id, { endTime: e.target.value })}
                          />
                        </div>

                        <div className="space-y-2">
                          <Label>Tipo</Label>
                          <Select
                            value={window.type}
                            onValueChange={(value: "preventivo" | "correctivo") =>
                              updateMaintenanceWindow(window.id, { type: value })
                            }
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="preventivo">Preventivo</SelectItem>
                              <SelectItem value="correctivo">Correctivo</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="mt-4 space-y-2">
                        <Label>Descripción</Label>
                        <Input
                          value={window.description}
                          onChange={(e) => updateMaintenanceWindow(window.id, { description: e.target.value })}
                          placeholder="Descripción del mantenimiento"
                        />
                      </div>

                      <div className="mt-4 flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Switch
                            checked={window.recurring}
                            onCheckedChange={(checked) => updateMaintenanceWindow(window.id, { recurring: checked })}
                          />
                          <Label>Recurrente</Label>
                          {window.recurring && <Badge variant="outline">Semanal</Badge>}
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => removeMaintenanceWindow(window.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="integrations" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Wifi className="w-4 h-4" />
                  <span>API del Clima</span>
                </CardTitle>
                <CardDescription>Configuración de la integración con servicios meteorológicos</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Habilitar API del Clima</Label>
                    <p className="text-sm text-gray-500">Obtener datos meteorológicos en tiempo real</p>
                  </div>
                  <Switch
                    checked={config.integrations.weatherApi.enabled}
                    onCheckedChange={(checked) =>
                      updateIntegrations({
                        weatherApi: { ...config.integrations.weatherApi, enabled: checked },
                      })
                    }
                  />
                </div>

                {config.integrations.weatherApi.enabled && (
                  <>
                    <div className="space-y-2">
                      <Label>API Key</Label>
                      <div className="relative">
                        <Input
                          type={showApiKey ? "text" : "password"}
                          value={config.integrations.weatherApi.apiKey}
                          onChange={(e) =>
                            updateIntegrations({
                              weatherApi: { ...config.integrations.weatherApi, apiKey: e.target.value },
                            })
                          }
                          placeholder="Ingresa tu API key de OpenWeatherMap"
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                          onClick={() => setShowApiKey(!showApiKey)}
                        >
                          {showApiKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </Button>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Intervalo de Actualización (segundos)</Label>
                      <Select
                        value={config.integrations.weatherApi.updateInterval.toString()}
                        onValueChange={(value) =>
                          updateIntegrations({
                            weatherApi: {
                              ...config.integrations.weatherApi,
                              updateInterval: Number.parseInt(value),
                            },
                          })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="300">5 minutos</SelectItem>
                          <SelectItem value="600">10 minutos</SelectItem>
                          <SelectItem value="1800">30 minutos</SelectItem>
                          <SelectItem value="3600">1 hora</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Settings className="w-4 h-4" />
                  <span>Sistema SCADA</span>
                </CardTitle>
                <CardDescription>Integración con sistemas de control y adquisición de datos</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Habilitar SCADA</Label>
                    <p className="text-sm text-gray-500">Conectar con sistema SCADA existente</p>
                  </div>
                  <Switch
                    checked={config.integrations.scada.enabled}
                    onCheckedChange={(checked) =>
                      updateIntegrations({
                        scada: { ...config.integrations.scada, enabled: checked },
                      })
                    }
                  />
                </div>

                {config.integrations.scada.enabled && (
                  <>
                    <div className="space-y-2">
                      <Label>Endpoint</Label>
                      <Input
                        value={config.integrations.scada.endpoint}
                        onChange={(e) =>
                          updateIntegrations({
                            scada: { ...config.integrations.scada, endpoint: e.target.value },
                          })
                        }
                        placeholder="tcp://192.168.1.100:502"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Protocolo</Label>
                      <Select
                        value={config.integrations.scada.protocol}
                        onValueChange={(value: "modbus" | "opcua") =>
                          updateIntegrations({
                            scada: { ...config.integrations.scada, protocol: value },
                          })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="modbus">Modbus TCP</SelectItem>
                          <SelectItem value="opcua">OPC UA</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="flex justify-end space-x-2 pt-4 border-t">
          <Button variant="outline" onClick={onClose}>
            Cancelar
          </Button>
          <Button onClick={handleSave} disabled={!hasChanges}>
            <Save className="w-4 h-4 mr-2" />
            Guardar Configuración
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
