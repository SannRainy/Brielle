import { Dialog, DialogPanel, DialogTitle } from '@headlessui/react';
import { useForm } from '@inertiajs/react';
import { X } from 'lucide-react';
import React from 'react';

// Tipe data untuk props
interface User {
    id: number;
    name: string;
    email: string;
    phone: string | null;
    asal: string | null;
    role: 'admin' | 'developer' | 'client';
}

interface UserEditModalProps {
    user: User;
    onClose: () => void;
}

const UserEditModal: React.FC<UserEditModalProps> = ({ user, onClose }) => {
    const { data, setData, put, processing, errors } = useForm({
        name: user.name,
        email: user.email,
        phone: user.phone || '',
        asal: user.asal || '',
        role: user.role,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('users.update', user.id), {
            preserveScroll: true,
            onSuccess: onClose,
        });
    };

    return (
        <Dialog open onClose={onClose} className="relative z-50">
            <div className="fixed inset-0 bg-ink/65" />
            <div className="fixed inset-0 overflow-y-auto p-3 sm:p-6">
                <div className="flex min-h-full items-center justify-center">
                    <DialogPanel className="w-full max-w-2xl overflow-hidden border border-ink/15 bg-paper text-ink">
                        <div className="max-h-[90vh] overflow-y-auto p-5 sm:p-6">
                            <div className="section-header items-start sm:items-start">
                                <div>
                                    <p className="section-kicker">User management</p>
                                    <DialogTitle className="section-heading">Edit {user.name}</DialogTitle>
                                </div>
                                <button
                                    onClick={onClose}
                                    className="grid h-9 w-9 cursor-pointer place-items-center border border-ink/15 hover:border-ink"
                                >
                                    <X size={17} />
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
                                {/* Nama */}
                                <div>
                                    <label htmlFor="name" className="form-label">
                                        Nama
                                    </label>
                                    <input
                                        id="name"
                                        type="text"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        className="field-control mt-2"
                                    />
                                    {errors.name && <p className="form-error">{errors.name}</p>}
                                </div>

                                {/* Email */}
                                <div>
                                    <label htmlFor="email" className="form-label">
                                        Email
                                    </label>
                                    <input
                                        id="email"
                                        type="email"
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                        className="field-control mt-2"
                                    />
                                    {errors.email && <p className="form-error">{errors.email}</p>}
                                </div>

                                {/* Nomor HP */}
                                <div>
                                    <label htmlFor="phone" className="form-label">
                                        Nomor HP
                                    </label>
                                    <input
                                        id="phone"
                                        type="text"
                                        value={data.phone}
                                        onChange={(e) => setData('phone', e.target.value)}
                                        className="field-control mt-2"
                                    />
                                    {errors.phone && <p className="form-error">{errors.phone}</p>}
                                </div>

                                {/* Asal */}
                                <div>
                                    <label htmlFor="asal" className="form-label">
                                        Asal
                                    </label>
                                    <input
                                        id="asal"
                                        type="text"
                                        value={data.asal}
                                        onChange={(e) => setData('asal', e.target.value)}
                                        className="field-control mt-2"
                                    />
                                    {errors.asal && <p className="form-error">{errors.asal}</p>}
                                </div>

                                {/* Role */}
                                <div className="sm:col-span-2">
                                    <label htmlFor="role" className="form-label">
                                        Role
                                    </label>
                                    <select
                                        id="role"
                                        value={data.role}
                                        onChange={(e) => setData('role', e.target.value as 'admin' | 'developer' | 'client')}
                                        className="field-control mt-2"
                                    >
                                        <option value="admin">Admin</option>
                                        <option value="developer">Developer</option>
                                        <option value="client">Client</option>
                                    </select>
                                    {errors.role && <p className="form-error">{errors.role}</p>}
                                </div>

                                {/* Tombol Aksi */}
                                <div className="flex flex-col-reverse gap-2 border-t border-ink/6 pt-5 sm:col-span-2 sm:flex-row sm:justify-end">
                                    <button type="button" onClick={onClose} className="secondary-action">
                                        Batal
                                    </button>
                                    <button type="submit" disabled={processing} className="primary-action">
                                        {processing ? 'Menyimpan...' : 'Simpan Perubahan'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </DialogPanel>
                </div>
            </div>
        </Dialog>
    );
};

export default UserEditModal;
