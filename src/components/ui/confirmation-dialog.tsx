"use client"

import { AlertTriangle, CheckCircle, XCircle } from "lucide-react"
import { ReactNode } from "react"

interface ConfirmationDialogProps {
    isOpen: boolean
    onClose: () => void
    onConfirm: () => void
    title: string
    message: string
    confirmText?: string
    cancelText?: string
    type?: "warning" | "danger" | "info"
    children?: ReactNode
}

export function ConfirmationDialog({
    isOpen,
    onClose,
    onConfirm,
    title,
    message,
    confirmText = "Confirm",
    cancelText = "Cancel",
    type = "warning",
    children
}: ConfirmationDialogProps) {
    if (!isOpen) return null

    const icons = {
        warning: <AlertTriangle className="h-8 w-8 text-yellow-600" />,
        danger: <XCircle className="h-8 w-8 text-red-600" />,
        info: <CheckCircle className="h-8 w-8 text-primary" />
    }

    const buttonColors = {
        warning: "bg-yellow-600 hover:bg-yellow-700 focus:ring-yellow-500",
        danger: "bg-red-600 hover:bg-red-700 focus:ring-red-500",
        info: "bg-primary hover:bg-primary focus:ring-blue-500"
    }

    return (
        <div
            className="fixed inset-0 z-50 overflow-y-auto"
            aria-labelledby="modal-title"
            role="dialog"
            aria-modal="true"
        >
            <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
                {/* Background overlay */}
                <div
                    className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
                    aria-hidden="true"
                    onClick={onClose}
                />

                {/* Dialog panel */}
                <div className="inline-block align-bottom bg-white rounded-lg px-6 pt-6 pb-6 text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
                    <div className="sm:flex sm:items-start">
                        <div className="mx-auto flex-shrink-0 flex items-center justify-center h-16 w-16 rounded-full bg-gray-100 sm:mx-0 sm:h-12 sm:w-12">
                            {icons[type]}
                        </div>
                        <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
                            <h3 className="text-xl font-bold text-gray-900 mb-3 select-text" id="modal-title">
                                {title}
                            </h3>
                            <div className="mt-2">
                                <p className="text-lg text-gray-700 leading-relaxed select-text">
                                    {message}
                                </p>
                                {children && (
                                    <div className="mt-4">
                                        {children}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="mt-6 sm:mt-6 sm:flex sm:flex-row-reverse gap-3">
                        <button
                            type="button"
                            className={`w-full inline-flex justify-center rounded-lg border border-transparent shadow-sm px-6 py-3 text-lg font-medium text-white ${buttonColors[type]} focus:outline-none sm:ml-3 sm:w-auto sm:text-lg min-h-[48px] transition-all duration-200`}
                            onClick={onConfirm}
                        >
                            {confirmText}
                        </button>
                        <button
                            type="button"
                            className="mt-3 w-full inline-flex justify-center rounded-lg border-2 border-gray-300 shadow-sm px-6 py-3 bg-white text-lg font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-400 focus:outline-none sm:mt-0 sm:w-auto sm:text-lg min-h-[48px] transition-all duration-200"
                            onClick={onClose}
                        >
                            {cancelText}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}