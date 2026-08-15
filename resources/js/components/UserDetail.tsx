import { Dialog, DialogPanel, DialogTitle } from '@headlessui/react';
import { Mail, MapPin, Phone, ShieldCheck, X } from 'lucide-react';

interface Props {
    user: { id: number; name: string; email: string; phone: string; asal: string; role: string };
    onClose: () => void;
}
export default function UserDetail({ user, onClose }: Props) {
    return (
        <Dialog open onClose={onClose} className="relative z-50">
            <div className="fixed inset-0 bg-ink/65" />
            <div className="fixed inset-0 overflow-y-auto p-3 sm:p-6">
                <div className="flex min-h-full items-center justify-center">
                    <DialogPanel className="w-full max-w-lg overflow-hidden border border-ink/15 bg-paper text-ink">
                        <div className="border-b border-ink/10 bg-cream p-5 sm:p-6">
                            <div className="flex items-start justify-between">
                                <span className="grid h-14 w-14 place-items-center bg-paper font-serif text-2xl text-ink">
                                    {user.name.charAt(0).toUpperCase()}
                                </span>
                                <button
                                    onClick={onClose}
                                    className="grid h-9 w-9 cursor-pointer place-items-center border border-ink/15 text-ink/55 hover:border-ink hover:text-ink"
                                >
                                    <X size={18} />
                                </button>
                            </div>
                            <p className="section-kicker mt-5">User profile</p>
                            <DialogTitle className="section-heading">{user.name}</DialogTitle>
                            <span className="mt-3 inline-flex border border-ink/15 bg-paper px-2.5 py-1 text-[10px] font-semibold tracking-wide uppercase">
                                {user.role}
                            </span>
                        </div>
                        <div className="p-5 sm:p-6">
                            {[
                                [Mail, 'Email', user.email],
                                [Phone, 'Nomor HP', user.phone || '-'],
                                [MapPin, 'Asal', user.asal || '-'],
                            ].map(([Icon, label, value]) => {
                                const ItemIcon = Icon as typeof Mail;
                                return (
                                    <div key={String(label)} className="flex items-center gap-4 border-b border-ink/10 px-5 py-4 last:border-b-0">
                                        <ItemIcon size={18} className="text-rust" />
                                        <div>
                                            <p className="text-[10px] font-semibold tracking-[0.14em] text-rust uppercase">{String(label)}</p>
                                            <p className="mt-1 text-sm font-medium text-ink/75">{String(value)}</p>
                                        </div>
                                    </div>
                                );
                            })}
                            <div className="mt-4 flex items-start gap-3 border border-rust/20 bg-rust/5 p-4">
                                <ShieldCheck size={19} className="shrink-0" />
                                <p className="text-sm leading-6 font-medium text-ink/55">
                                    Akun ini memiliki akses sebagai <strong className="capitalize">{user.role}</strong> sesuai ruang kerja yang
                                    ditentukan.
                                </p>
                            </div>
                        </div>
                    </DialogPanel>
                </div>
            </div>
        </Dialog>
    );
}
