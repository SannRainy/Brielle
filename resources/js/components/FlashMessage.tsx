import { CheckCircle2, X, XCircle } from 'lucide-react';
import { useEffect, useState } from 'react';

interface Props {
    message: string;
    type: 'success' | 'error';
    onClose?: () => void;
    duration?: number;
}
export default function FlashMessage({ message, type, onClose, duration = 5000 }: Props) {
    const [visible, setVisible] = useState(true);
    useEffect(() => {
        const timer = setTimeout(() => {
            setVisible(false);
            onClose?.();
        }, duration);
        return () => clearTimeout(timer);
    }, [duration, onClose]);
    if (!visible) return null;
    const Icon = type === 'success' ? CheckCircle2 : XCircle;
    return (
        <div
            role="alert"
            className={`fixed top-4 right-3 left-3 z-50 flex items-center gap-3 border p-4 sm:right-4 sm:left-auto sm:max-w-md ${type === 'success' ? 'border-success/25 bg-success-soft text-success' : 'border-danger/25 bg-danger-soft text-danger'}`}
        >
            <Icon size={19} className="shrink-0" />
            <span className="min-w-0 flex-1 text-sm font-medium">{message}</span>
            <button
                onClick={() => {
                    setVisible(false);
                    onClose?.();
                }}
                className="grid h-8 w-8 shrink-0 place-items-center border border-ink/15 hover:bg-ink/5"
                aria-label="Tutup"
            >
                <X size={15} />
            </button>
        </div>
    );
}
