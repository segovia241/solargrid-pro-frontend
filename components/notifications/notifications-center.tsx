"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Bell, AlertTriangle, Info, Wrench, Settings, Check, CheckCheck, Trash2, ExternalLink } from "lucide-react"
import { useNotifications } from "@/contexts/notifications-context"
import { formatDistanceToNow } from "date-fns"
import { es } from "date-fns/locale"
import type { Notification } from "@/types"

interface NotificationsCenterProps {
  open: boolean
  onClose: () => void
}

export function NotificationsCenter({ open, onClose }: NotificationsCenterProps) {
  const { notifications, unreadCount, markAsRead, markAllAsRead, removeNotification, clearAll } = useNotifications()

  const [filter, setFilter] = useState<"all" | "unread" | "alert" | "maintenance" | "system">("all")

  const filteredNotifications = notifications.filter((notification) => {
    if (filter === "all") return true
    if (filter === "unread") return !notification.read
    return notification.type === filter
  })

  const getNotificationIcon = (type: string, severity: string) => {
    switch (type) {
      case "alert":
        return severity === "critical" ? (
          <AlertTriangle className="w-4 h-4 text-red-500" />
        ) : (
          <AlertTriangle className="w-4 h-4 text-yellow-500" />
        )
      case "maintenance":
        return <Wrench className="w-4 h-4 text-blue-500" />
      case "system":
        return <Settings className="w-4 h-4 text-gray-500" />
      default:
        return <Info className="w-4 h-4 text-blue-500" />
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "border-l-red-500 bg-red-50"
      case "warning":
        return "border-l-yellow-500 bg-yellow-50"
      case "info":
        return "border-l-blue-500 bg-blue-50"
      default:
        return "border-l-gray-500 bg-gray-50"
    }
  }

  const handleNotificationClick = (notification: Notification) => {
    if (!notification.read) {
      markAsRead(notification.id)
    }

    if (notification.actionUrl) {
      // In a real app, this would navigate to the URL
      console.log("Navigate to:", notification.actionUrl)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh]">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="flex items-center space-x-2">
              <Bell className="w-5 h-5" />
              <span>Centro de Notificaciones</span>
              {unreadCount > 0 && <Badge variant="destructive">{unreadCount}</Badge>}
            </DialogTitle>
            <div className="flex space-x-2">
              {unreadCount > 0 && (
                <Button variant="outline" size="sm" onClick={markAllAsRead}>
                  <CheckCheck className="w-4 h-4 mr-2" />
                  Marcar todas como leídas
                </Button>
              )}
              <Button variant="outline" size="sm" onClick={clearAll}>
                <Trash2 className="w-4 h-4 mr-2" />
                Limpiar todo
              </Button>
            </div>
          </div>
        </DialogHeader>

        <Tabs value={filter} onValueChange={(value: any) => setFilter(value)}>
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="all">Todas ({notifications.length})</TabsTrigger>
            <TabsTrigger value="unread">No leídas ({unreadCount})</TabsTrigger>
            <TabsTrigger value="alert">Alertas ({notifications.filter((n) => n.type === "alert").length})</TabsTrigger>
            <TabsTrigger value="maintenance">
              Mantenimiento ({notifications.filter((n) => n.type === "maintenance").length})
            </TabsTrigger>
            <TabsTrigger value="system">
              Sistema ({notifications.filter((n) => n.type === "system").length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value={filter} className="mt-4">
            <ScrollArea className="h-[400px] pr-4">
              {filteredNotifications.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <Bell className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No hay notificaciones {filter !== "all" ? `de tipo ${filter}` : ""}</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {filteredNotifications.map((notification) => (
                    <NotificationItem
                      key={notification.id}
                      notification={notification}
                      onClick={() => handleNotificationClick(notification)}
                      onMarkAsRead={() => markAsRead(notification.id)}
                      onRemove={() => removeNotification(notification.id)}
                      getIcon={getNotificationIcon}
                      getSeverityColor={getSeverityColor}
                    />
                  ))}
                </div>
              )}
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}

interface NotificationItemProps {
  notification: Notification
  onClick: () => void
  onMarkAsRead: () => void
  onRemove: () => void
  getIcon: (type: string, severity: string) => React.ReactNode
  getSeverityColor: (severity: string) => string
}

function NotificationItem({
  notification,
  onClick,
  onMarkAsRead,
  onRemove,
  getIcon,
  getSeverityColor,
}: NotificationItemProps) {
  return (
    <div
      className={`p-4 border-l-4 rounded-lg cursor-pointer transition-colors hover:bg-gray-50 ${getSeverityColor(
        notification.severity,
      )} ${!notification.read ? "ring-2 ring-blue-200" : ""}`}
      onClick={onClick}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3 flex-1">
          {getIcon(notification.type, notification.severity)}
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-2 mb-1">
              <h4 className="font-medium text-sm">{notification.title}</h4>
              {!notification.read && <div className="w-2 h-2 bg-blue-500 rounded-full" />}
            </div>
            <p className="text-sm text-gray-600 mb-2">{notification.message}</p>
            <div className="flex items-center space-x-4 text-xs text-gray-500">
              <span>
                {formatDistanceToNow(new Date(notification.timestamp), {
                  addSuffix: true,
                  locale: es,
                })}
              </span>
              {notification.plantId && <span>Planta ID: {notification.plantId}</span>}
              {notification.actionUrl && (
                <span className="flex items-center space-x-1 text-blue-600">
                  <ExternalLink className="w-3 h-3" />
                  <span>Ver detalles</span>
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex space-x-1 ml-2">
          {!notification.read && (
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => {
                e.stopPropagation()
                onMarkAsRead()
              }}
              className="h-8 w-8 p-0"
            >
              <Check className="w-3 h-3" />
            </Button>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={(e) => {
              e.stopPropagation()
              onRemove()
            }}
            className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
          >
            <Trash2 className="w-3 h-3" />
          </Button>
        </div>
      </div>
    </div>
  )
}
