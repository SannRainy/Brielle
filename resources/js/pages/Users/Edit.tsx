import PageHeader from '@/components/PageHeader';
import AppLayout from '@/layouts/app-layout';
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Save } from 'lucide-react';
import { FormEvent } from 'react';

type User = { id: number; name: string; email: string; phone?: string | null; asal?: string | null; role: string };
type Role = { value: string; label: string };

export default function EditUser({ user, roles }: { user: User; roles: Role[] }) {
    const { data, setData, put, processing, errors } = useForm({
        name: user.name,
        email: user.email,
        phone: user.phone ?? '',
        asal: user.asal ?? '',
        role: user.role,
        password: '',
        password_confirmation: '',
    });
    const submit = (event: FormEvent) => {
        event.preventDefault();
        put(route('users.update', user.id));
    };

    return (
        <AppLayout>
            <Head title={`Edit ${user.name}`} />
            <div className="app-page">
                <PageHeader
                    eyebrow="User management"
                    title={`Edit ${user.name}`}
                    description="Perbarui identitas, role, dan akses akun pengguna."
                    actions={
                        <Link href={route('users.index')} className="secondary-action">
                            <ArrowLeft size={15} /> Kembali
                        </Link>
                    }
                />
                <form onSubmit={submit} className="surface-card mx-auto max-w-4xl p-5 sm:p-7">
                    <div className="section-header">
                        <div>
                            <p className="section-kicker">Account record</p>
                            <h2 className="section-heading">Informasi pengguna</h2>
                        </div>
                    </div>
                    <div className="mt-6 grid gap-5 sm:grid-cols-2">
                        {[
                            ['name', 'Nama', 'text'],
                            ['email', 'Email', 'email'],
                            ['phone', 'Nomor HP', 'text'],
                            ['asal', 'Asal', 'text'],
                            ['password', 'Password baru', 'password'],
                            ['password_confirmation', 'Konfirmasi password', 'password'],
                        ].map(([name, label, type]) => (
                            <label key={name} className="form-label">
                                {label}
                                <input
                                    type={type}
                                    className="field-control mt-2"
                                    value={String(data[name as keyof typeof data])}
                                    onChange={(event) => setData(name as keyof typeof data, event.target.value)}
                                />
                                {errors[name as keyof typeof errors] && <span className="form-error">{errors[name as keyof typeof errors]}</span>}
                            </label>
                        ))}
                        <label className="form-label sm:col-span-2">
                            Role
                            <select className="field-control mt-2" value={data.role} onChange={(event) => setData('role', event.target.value)}>
                                {roles.map((role) => (
                                    <option key={role.value} value={role.value}>
                                        {role.label}
                                    </option>
                                ))}
                            </select>
                            {errors.role && <span className="form-error">{errors.role}</span>}
                        </label>
                    </div>
                    <div className="mt-7 flex justify-end border-t border-ink/10 pt-5">
                        <button type="submit" disabled={processing} className="primary-action">
                            <Save size={15} /> {processing ? 'Menyimpan...' : 'Simpan perubahan'}
                        </button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
