
"use client"

import { useToast } from "@/hooks/use-toast"
import {
  Toast,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from "@/components/ui/toast"

export function Toaster() {
  const { toasts } = useToast()

  // High-verbosity defensive normalization
  const safeToasts = Array.isArray(toasts) ? toasts : [];

  return (
    <ToastProvider>
      {safeToasts.map(function (toastItem) {
        if (!toastItem || typeof toastItem !== 'object') return null;
        const { id, title, description, action, ...props } = toastItem;
        return (
          <Toast key={id} {...props}>
            <div className="grid gap-1">
              {title && <ToastTitle>{title}</ToastTitle>}
              {description && (
                <ToastDescription>{description}</ToastDescription>
              )}
            </div>
            {action}
            <ToastClose />
          </Toast>
        )
      })}
      <ToastViewport />
    </ToastProvider>
  )
}
