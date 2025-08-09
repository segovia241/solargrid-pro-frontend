export interface Plant {
  id: string
  name: string
  location: string
  coordinates: {
    lat: number
    lng: number
  }
  capacity: number
  currentOutput: number
  efficiency: number
  status: "online" | "offline" | "warning"
  installationDate: string
}

export interface RealTimeMetrics {
  totalProduction: number
  currentProduction: number
  efficiency: number
  connectedPlants: number
  totalPlants: number
  activeAlerts: number
}

export interface ProductionData {
  timestamp: string
  actual: number
  predicted: number
}

export interface Alert {
  id: string
  title: string
  message: string
  severity: "critical" | "warning" | "info"
  timestamp: string
  plant: string
  acknowledged: boolean
}

export interface WeatherData {
  temperature: number
  condition: string
  humidity: number
  windSpeed: number
  solarIrradiance: number
  feelsLike: number
  location: string
  forecast: Array<{
    time: string
    temp: number
    condition: string
  }>
}

export interface User {
  id: string
  email: string
  name: string
  role: "admin" | "operator" | "viewer"
  avatar?: string
  preferences: UserPreferences
  createdAt: string
  lastLogin?: string
}

export interface UserPreferences {
  theme: "light" | "dark" | "system"
  language: "es" | "en"
  notifications: NotificationSettings
  dashboard: DashboardSettings
}

export interface NotificationSettings {
  email: boolean
  push: boolean
  sound: boolean
  criticalAlerts: boolean
  warningAlerts: boolean
  infoAlerts: boolean
  maintenanceReminders: boolean
}

export interface DashboardSettings {
  refreshInterval: number // seconds
  defaultView: "grid" | "list"
  chartsTheme: "light" | "dark"
  showPredictions: boolean
  compactMode: boolean
}

export interface Notification {
  id: string
  title: string
  message: string
  type: "alert" | "maintenance" | "system" | "info"
  severity: "critical" | "warning" | "info"
  read: boolean
  timestamp: string
  actionUrl?: string
  plantId?: string
}

export interface SystemConfig {
  alertThresholds: AlertThresholds
  maintenanceWindows: MaintenanceWindow[]
  integrations: IntegrationSettings
}

export interface AlertThresholds {
  lowEfficiency: number
  highTemperature: number
  lowPower: number
  communicationTimeout: number // minutes
}

export interface MaintenanceWindow {
  id: string
  plantId: string
  startTime: string
  endTime: string
  type: "preventivo" | "correctivo"
  description: string
  recurring: boolean
}

export interface IntegrationSettings {
  weatherApi: {
    enabled: boolean
    apiKey: string
    updateInterval: number
  }
  scada: {
    enabled: boolean
    endpoint: string
    protocol: "modbus" | "opcua"
  }
}
