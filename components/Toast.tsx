import React, { useEffect } from 'react';
import { X, CheckCircle, AlertCircle, AlertTriangle, Info } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

interface ToastProps {
    message: string;
    onClose: () => void;
    duration?: number;
    type?: ToastType;
}

const Toast: React.FC<ToastProps> = ({ message, onClose, duration = 3000, type = 'success' }) => {
    const typeStyles = {
        success: { bg: 'bg-green-600', hover: 'bg-green-700', icon: CheckCircle },
        error: { bg: 'bg-red-600', hover: 'bg-red-700', icon: AlertCircle },
        warning: { bg: 'bg-yellow-500', hover: 'bg-yellow-600', icon: AlertTriangle },
        info: { bg: 'bg-blue-600', hover: 'bg-blue-700', icon: Info },
    };

    const { bg, hover, icon: Icon } = typeStyles[type];
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, duration);

        return () => clearTimeout(timer);
    }, [onClose, duration]);

    return (
        <div className="fixed top-5 right-5 z-50 animate-bounce-in">
            <div className={`flex items-center ${bg} text-white px-4 py-3 rounded-lg shadow-xl min-w-[300px]`}>
                <Icon className="w-5 h-5 mr-3" />
                <p className="flex-1 font-medium">{message}</p>
                <button
                    onClick={onClose}
                    className={`ml-4 ${hover} rounded-full p-1 transition-colors`}
                >
                    <X className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
};

export default Toast;
