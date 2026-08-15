import { Dialog, DialogPanel, DialogTitle } from '@headlessui/react';
import { Bell, Clock3, X } from 'lucide-react';

interface Props {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    message: string;
    createdAt: string;
}
export default function NotificationModal({ isOpen, onClose, title, message, createdAt }: Props) {
    return (
        <Dialog open={isOpen} onClose={onClose} className="relative z-50">
            <div className="fixed inset-0 bg-ink/65" />
            <div className="fixed inset-0 overflow-y-auto p-3 sm:p-6">
                <div className="flex min-h-full items-center justify-center">
                    <DialogPanel className="w-full max-w-lg overflow-hidden border border-ink/15 bg-paper text-ink">
                        <header className="border-b border-ink/10 bg-skywash p-5 sm:p-6">
                            <div className="flex items-start justify-between gap-4">
                                <span className="grid h-11 w-11 shrink-0 place-items-center bg-skywash text-ink">
                                    <Bell size={20} />
                                </span>
                                <button
                                    onClick={onClose}
                                    className="grid h-9 w-9 place-items-center border border-ink/15 text-ink/55 hover:border-ink hover:text-ink"
                                >
                                    <X size={18} />
                                </button>
                            </div>
                            <p className="section-kicker mt-5">Notification</p>
                            <DialogTitle className="section-heading">{title}</DialogTitle>
                        </header>
                        <div className="p-5 sm:p-6">
                            <p className="text-sm leading-7 text-ink/55">{message}</p>
                            <p className="mt-6 flex items-center gap-2 border-t border-ink/10 pt-4 text-xs font-medium text-ink/45">
                                <Clock3 size={14} />
                                {new Date(createdAt).toLocaleString('id-ID', { dateStyle: 'long', timeStyle: 'short' })}
                            </p>
                            <button onClick={onClose} className="primary-action mt-6 w-full">
                                Tutup
                            </button>
                        </div>
                    </DialogPanel>
                </div>
            </div>
        </Dialog>
    );
}
