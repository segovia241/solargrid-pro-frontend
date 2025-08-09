"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { User, Settings, Bell, Save } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"
import type { User as UserType } from "@/types"

interface UserProfileProps {
  open: boolean
  onClose: () => void
}

export function UserProfile({ open, onClose }: UserProfileProps) {
  const { user, updateUser } = useAuth()
  const [formData, setFormData] = useState<UserType | null>(user)
  const [hasChanges, setHasChanges] = useState(false)

  if (!user || !formData) return null

  const handleSave = () => {
    updateUser(formData)
    setHasChanges(false)
    // In real app: await apiClient.updateUserProfile(formData)
  }

  const updateFormData = (updates: Partial<UserType>) => {
    setFormData((prev) => (prev ? { ...prev, ...updates } : null))
    setHasChanges(true)
  }

  const updatePreferences = (updates: Partial<UserType["preferences"]>) => {
    if (formData) {
      updateFormData({
        preferences: { ...formData.preferences, ...updates },
      })
    }
  }

  const updateNotificationSettings = (updates: Partial<UserType["preferences"]["notifications"]>) => {
    if (formData) {
      updatePreferences({
        notifications: { ...formData.preferences.notifications, ...updates },
      })
    }
  }

  const updateDashboardSettings = (updates: Partial<UserType["preferences"]["dashboard"]>) => {
    if (formData) {
      updatePreferences({
        dashboard: { ...formData.preferences.dashboard, ...updates },
      })
    }
  }

  const getRoleBadgeVariant = (role: string) => {
    switch (role) {
      case "admin":
        return "default"
      case "operator":
        return "secondary"
      case "viewer":
        return "outline"
      default:
        return "outline"
    }
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <User className="w-5 h-5" />
            <span>Perfil de Usuario</span>
          </DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="profile" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="profile">Perfil</TabsTrigger>
            <TabsTrigger value="notifications">Notificaciones</TabsTrigger>
            <TabsTrigger value="preferences">Preferencias</TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <User className="w-4 h-4" />
                  <span>Información Personal</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center space-x-6">
                  <Avatar className="w-20 h-20">
                    <AvatarImage src={formData.avatar || "/placeholder.svg"} />
                    <AvatarFallback className="text-lg">
                      {formData.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <h3 className="text-xl font-semibold">{formData.name}</h3>
                      <Badge variant={getRoleBadgeVariant(formData.role)}>{formData.role}</Badge>
                    </div>
                    <p className="text-gray-600">{formData.email}</p>
                    <p className="text-sm text-gray-500">
                      Último acceso: {new Date(formData.lastLogin || "").toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nombre Completo</Label>
                    <Input id="name" value={formData.name} onChange={(e) => updateFormData({ name: e.target.value })} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => updateFormData({ email: e.target.value })}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Bell className="w-4 h-4" />
                  <span>Configuración de Notificaciones</span>
                </CardTitle>
                <CardDescription>Configura cómo y cuándo quieres recibir notificaciones</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Notificaciones por Email</Label>
                      <p className="text-sm text-gray-500">Recibir alertas por correo electrónico</p>
                    </div>
                    <Switch
                      checked={formData.preferences.notifications.email}
                      onCheckedChange={(checked) => updateNotificationSettings({ email: checked })}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Notificaciones Push</Label>
                      <p className="text-sm text-gray-500">Notificaciones del navegador</p>
                    </div>
                    <Switch
                      checked={formData.preferences.notifications.push}
                      onCheckedChange={(checked) => updateNotificationSettings({ push: checked })}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Sonidos de Alerta</Label>
                      <p className="text-sm text-gray-500">Reproducir sonidos para alertas</p>
                    </div>
                    <Switch
                      checked={formData.preferences.notifications.sound}
                      onCheckedChange={(checked) => updateNotificationSettings({ sound: checked })}
                    />
                  </div>
                </div>

                <div className="border-t pt-4">
                  <h4 className="font-medium mb-4">Tipos de Alertas</h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Alertas Críticas</Label>
                        <p className="text-sm text-gray-500">Fallos del sistema, emergencias</p>
                      </div>
                      <Switch
                        checked={formData.preferences.notifications.criticalAlerts}
                        onCheckedChange={(checked) => updateNotificationSettings({ criticalAlerts: checked })}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Alertas de Advertencia</Label>
                        <p className="text-sm text-gray-500">Eficiencia baja, temperaturas altas</p>
                      </div>
                      <Switch
                        checked={formData.preferences.notifications.warningAlerts}
                        onCheckedChange={(checked) => updateNotificationSettings({ warningAlerts: checked })}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Alertas Informativas</Label>
                        <p className="text-sm text-gray-500">Actualizaciones del sistema, reportes</p>
                      </div>
                      <Switch
                        checked={formData.preferences.notifications.infoAlerts}
                        onCheckedChange={(checked) => updateNotificationSettings({ infoAlerts: checked })}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Recordatorios de Mantenimiento</Label>
                        <p className="text-sm text-gray-500">Mantenimientos programados</p>
                      </div>
                      <Switch
                        checked={formData.preferences.notifications.maintenanceReminders}
                        onCheckedChange={(checked) => updateNotificationSettings({ maintenanceReminders: checked })}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="preferences" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Settings className="w-4 h-4" />
                  <span>Preferencias del Sistema</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label>Tema</Label>
                    <Select
                      value={formData.preferences.theme}
                      onValueChange={(value: "light" | "dark" | "system") => updatePreferences({ theme: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="light">Claro</SelectItem>
                        <SelectItem value="dark">Oscuro</SelectItem>
                        <SelectItem value="system">Sistema</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Idioma</Label>
                    <Select
                      value={formData.preferences.language}
                      onValueChange={(value: "es" | "en") => updatePreferences({ language: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="es">Español</SelectItem>
                        <SelectItem value="en">English</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <h4 className="font-medium mb-4">Dashboard</h4>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label>Intervalo de Actualización</Label>
                      <Select
                        value={formData.preferences.dashboard.refreshInterval.toString()}
                        onValueChange={(value) => updateDashboardSettings({ refreshInterval: Number.parseInt(value) })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="15">15 segundos</SelectItem>
                          <SelectItem value="30">30 segundos</SelectItem>
                          <SelectItem value="60">1 minuto</SelectItem>
                          <SelectItem value="300">5 minutos</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Vista por Defecto</Label>
                      <Select
                        value={formData.preferences.dashboard.defaultView}
                        onValueChange={(value: "grid" | "list") => updateDashboardSettings({ defaultView: value })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="grid">Cuadrícula</SelectItem>
                          <SelectItem value="list">Lista</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="mt-4 space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Mostrar Predicciones</Label>
                        <p className="text-sm text-gray-500">Mostrar líneas de predicción en gráficos</p>
                      </div>
                      <Switch
                        checked={formData.preferences.dashboard.showPredictions}
                        onCheckedChange={(checked) => updateDashboardSettings({ showPredictions: checked })}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Modo Compacto</Label>
                        <p className="text-sm text-gray-500">Interfaz más densa con menos espaciado</p>
                      </div>
                      <Switch
                        checked={formData.preferences.dashboard.compactMode}
                        onCheckedChange={(checked) => updateDashboardSettings({ compactMode: checked })}
                      />
                    </div>
                  </div>
                </div>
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
            Guardar Cambios
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
