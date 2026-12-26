"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";
import { CheckCircle2, AlertCircle, AlertTriangle, Info, X } from "lucide-react";

const ToastContext = createContext(null);

const emptySubscribe = () => () => {};
function useIsMounted() {
  return useSyncExternalStore(emptySubscribe, () => true, () => false);
}

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
};

const TOAST_TYPES = {
  success: {
    icon: CheckCircle2,
    borderColor: "border-[var(--wd-success)]/40",
    badgeColor: "bg-[var(--wd-success)]/15 text-[var(--wd-success)]",
    barColor: "bg-[var(--wd-success)]",
    iconColor: "text-[var(--wd-success)]",
  },
  error: {
    icon: AlertCircle,
    borderColor: "border-[var(--wd-danger)]/40",
    badgeColor: "bg-[var(--wd-danger)]/15 text-[var(--wd-danger)]",
    barColor: "bg-[var(--wd-danger)]",
    iconColor: "text-[var(--wd-danger)]",
  },
  warning: {
    icon: AlertTriangle,
    borderColor: "border-[var(--wd-yellow)]/40",
    badgeColor: "bg-[var(--wd-yellow)]/15 text-[var(--wd-yellow)]",
    barColor: "bg-[var(--wd-yellow)]",
    iconColor: "text-[var(--wd-yellow)]",
  },
  info: {
    icon: Info,
    borderColor: "border-[var(--wd-gray)]",
    badgeColor: "bg-[var(--wd-hover)] text-[var(--wd-white)]",
    barColor: "bg-[var(--wd-yellow)]",
    iconColor: "text-[var(--wd-yellow)]",
  },
};

export const ToastItem = ({
  id,
  type = "info",
  title,
  message,
  duration = 4000,
  onClose,
}) => {
  const [isExiting, setIsExiting] = useState(false);
  const [progress, setProgress] = useState(100);

  const config = TOAST_TYPES[type] || TOAST_TYPES.info;
  const IconComponent = config.icon;

  const handleClose = useCallback(() => {
    setIsExiting(true);
    setTimeout(() => {
      if (onClose) onClose(id);
    }, 300);
  }, [id, onClose]);

  useEffect(() => {
    if (duration === Infinity) return;

    const intervalTime = 50;
    const step = (intervalTime / duration) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev <= step) {
          clearInterval(timer);
          handleClose();
          return 0;
        }
        return prev - step;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [duration, handleClose]);

  return (
    <div
      className={`
        pointer-events-auto relative overflow-hidden flex flex-col w-full max-w-sm
        bg-[var(--wd-charcoal)] border ${config.borderColor}
        rounded-xl p-4 transition-all duration-300 motion-reduce:transition-none
        ${isExiting ? "opacity-0 translate-x-12 scale-95" : "opacity-100 translate-x-0 scale-100"}
      `}
    >
      <div className="flex items-start gap-3">
        <div className={`p-2 rounded-lg ${config.badgeColor} shrink-0`}>
          <IconComponent size={18} className={config.iconColor} aria-hidden="true" />
        </div>
        <div className="flex-1 min-w-0 pt-0.5">
          {title && (
            <h4 className="text-sm font-semibold text-[var(--wd-white)] mb-0.5">
              {title}
            </h4>
          )}
          <p className="text-xs text-[var(--wd-muted)] leading-relaxed break-words">
            {message}
          </p>
        </div>
        <button
          type="button"
          onClick={handleClose}
          className="text-[var(--wd-muted)] hover:text-[var(--wd-white)] p-1 rounded-lg hover:bg-[var(--wd-hover)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wd-yellow)]"
          aria-label="Close notification"
        >
          <X size={16} aria-hidden="true" />
        </button>
      </div>

      {duration !== Infinity && (
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--wd-gray)] overflow-hidden">
          <div
            className={`h-full ${config.barColor} transition-all duration-75 ease-linear`}
            style={{ width: `${progress}%` }}
          />
        </div>
      )}
    </div>
  );
};

export const ToastPortal = ({ children }) => {
  const mounted = useIsMounted();

  if (!mounted) return null;

  return createPortal(
    <div className="fixed top-5 right-5 z-[9999] flex flex-col gap-3 pointer-events-none max-w-sm w-full px-4 sm:px-0">
      {children}
    </div>,
    document.body
  );
};

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback(
    ({ type = "info", title, message, duration = 4000 }) => {
      const id = Date.now() + Math.random().toString(36).substring(2, 9);
      setToasts((prev) => [...prev, { id, type, title, message, duration }]);
      return id;
    },
    []
  );

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const toast = {
    show: (msg, opts) => addToast({ message: msg, ...opts }),
    success: (msg, title, duration) =>
      addToast({ type: "success", title, message: msg, duration }),
    error: (msg, title, duration) =>
      addToast({ type: "error", title, message: msg, duration }),
    warning: (msg, title, duration) =>
      addToast({ type: "warning", title, message: msg, duration }),
    info: (msg, title, duration) =>
      addToast({ type: "info", title, message: msg, duration }),
  };

  return (
    <ToastContext.Provider value={{ toast, addToast, removeToast }}>
      {children}
      <ToastPortal>
        {toasts.map((item) => (
          <ToastItem key={item.id} {...item} onClose={removeToast} />
        ))}
      </ToastPortal>
    </ToastContext.Provider>
  );
};

export default function Toast({
  isOpen = true,
  type = "info",
  title,
  message,
  duration = 4000,
  onClose,
}) {
  const mounted = useIsMounted();

  if (!mounted || !isOpen) return null;

  return createPortal(
    <div className="fixed top-5 right-5 z-[9999] pointer-events-none max-w-sm w-full px-4 sm:px-0">
      <ToastItem
        type={type}
        title={title}
        message={message}
        duration={duration}
        onClose={onClose}
      />
    </div>,
    document.body
  );
}
