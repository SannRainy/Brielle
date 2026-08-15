import FlashMessage from '@/components/FlashMessage';
import PageHeader from '@/components/PageHeader';
import AppLayout, { User } from '@/layouts/app-layout';
import { Head, router, usePage } from '@inertiajs/react';
import { KeyRound, Save, ShieldCheck, UserRound } from 'lucide-react';
import { FormEvent, useState } from 'react';

type Flash = { message?: string; type?: 'success' | 'error' };
const Field = ({
    label,
    name,
    type = 'text',
    value,
    error,
    onChange,
}: {
    label: string;
    name: string;
    type?: string;
    value: string;
    error?: string;
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}) => (
    <div>
        <label htmlFor={name} className="form-label">
            {label}
        </label>
        <input id={name} name={name} type={type} value={value} onChange={onChange} className="field-control mt-2" />
        {error && <p className="form-error">{error}</p>}
    </div>
);

export default function Profile() {
    const { auth, flash } = usePage<{ auth: { user: User }; flash?: Flash }>().props;
    const user = auth.user;
    const [profile, setProfile] = useState({ name: user.name || '', email: user.email || '', phone: user.phone || '', asal: user.asal || '' });
    const [password, setPassword] = useState({ current_password: '', password: '', password_confirmation: '' });
    const [profileErrors, setProfileErrors] = useState<Record<string, string>>({});
    const [passwordErrors, setPasswordErrors] = useState<Record<string, string>>({});
    const [message, setMessage] = useState<Flash | null>(flash?.message ? flash : null);
    const [savingProfile, setSavingProfile] = useState(false);
    const [savingPassword, setSavingPassword] = useState(false);
    const profileChange = (e: React.ChangeEvent<HTMLInputElement>) => setProfile((value) => ({ ...value, [e.target.name]: e.target.value }));
    const passwordChange = (e: React.ChangeEvent<HTMLInputElement>) => setPassword((value) => ({ ...value, [e.target.name]: e.target.value }));
    const saveProfile = (e: FormEvent) => {
        e.preventDefault();
        setSavingProfile(true);
        router.put('/profile', profile, {
            onSuccess: () => {
                setMessage({ message: 'Profil berhasil diperbarui', type: 'success' });
                setProfileErrors({});
            },
            onError: (errors) => setProfileErrors(errors),
            onFinish: () => setSavingProfile(false),
        });
    };
    const savePassword = (e: FormEvent) => {
        e.preventDefault();
        setSavingPassword(true);
        router.put('/profile/password', password, {
            onSuccess: () => {
                setMessage({ message: 'Password berhasil diperbarui', type: 'success' });
                setPassword({ current_password: '', password: '', password_confirmation: '' });
                setPasswordErrors({});
            },
            onError: (errors) => setPasswordErrors(errors),
            onFinish: () => setSavingPassword(false),
        });
    };
    return (
        <AppLayout>
            <Head title="Profile" />
            <div className="app-page">
                <PageHeader eyebrow="Account settings" title="Profil saya" description="Kelola identitas akun dan keamanan akses workspace." />
                {message && <FlashMessage message={message.message || ''} type={message.type || 'success'} onClose={() => setMessage(null)} />}
                <section className="relative mb-5 overflow-hidden bg-ink p-6 text-paper sm:p-8">
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                        <span className="grid h-20 w-20 place-items-center bg-paper font-serif text-4xl font-normal text-ink">
                            {user.name?.[0]?.toUpperCase()}
                        </span>
                        <div>
                            <h2 className="font-serif text-3xl font-normal">{user.name}</h2>
                            <p className="mt-1 text-sm text-paper/40">{user.email}</p>
                            <span className="mt-3 inline-flex items-center gap-1.5 border border-paper/15 px-3 py-1 text-[10px] tracking-wider uppercase">
                                <ShieldCheck size={13} />
                                {user.role}
                            </span>
                        </div>
                    </div>
                </section>
                <div className="grid gap-5 xl:grid-cols-[1.15fr_0.85fr]">
                    <section className="surface-card p-5 sm:p-7">
                        <div className="mb-5 flex items-center gap-3 border-b border-ink/10 pb-5">
                            <span className="grid h-10 w-10 place-items-center bg-skywash text-ink">
                                <UserRound size={18} />
                            </span>
                            <div>
                                <p className="section-kicker">Identity</p>
                                <h3 className="section-heading text-xl">Informasi profil</h3>
                                <p className="section-copy mt-1 text-xs">Data yang tampil pada workspace.</p>
                            </div>
                        </div>
                        <form onSubmit={saveProfile} className="grid gap-5 sm:grid-cols-2">
                            <Field label="Nama" name="name" value={profile.name} error={profileErrors.name} onChange={profileChange} />
                            <Field
                                label="Email"
                                name="email"
                                type="email"
                                value={profile.email}
                                error={profileErrors.email}
                                onChange={profileChange}
                            />
                            <Field label="Nomor HP" name="phone" value={profile.phone} error={profileErrors.phone} onChange={profileChange} />
                            <Field label="Asal" name="asal" value={profile.asal} error={profileErrors.asal} onChange={profileChange} />
                            <button type="submit" disabled={savingProfile} className="primary-action sm:col-span-2 sm:w-fit">
                                <Save size={16} />
                                {savingProfile ? 'Menyimpan...' : 'Simpan profil'}
                            </button>
                        </form>
                    </section>
                    <section className="surface-card p-5 sm:p-7">
                        <div className="mb-5 flex items-center gap-3 border-b border-ink/10 pb-5">
                            <span className="grid h-10 w-10 place-items-center bg-cream text-rust">
                                <KeyRound size={18} />
                            </span>
                            <div>
                                <p className="section-kicker">Security</p>
                                <h3 className="section-heading text-xl">Keamanan akun</h3>
                                <p className="section-copy mt-1 text-xs">Perbarui password secara berkala.</p>
                            </div>
                        </div>
                        <form onSubmit={savePassword} className="space-y-5">
                            <Field
                                label="Password lama"
                                name="current_password"
                                type="password"
                                value={password.current_password}
                                error={passwordErrors.current_password}
                                onChange={passwordChange}
                            />
                            <Field
                                label="Password baru"
                                name="password"
                                type="password"
                                value={password.password}
                                error={passwordErrors.password}
                                onChange={passwordChange}
                            />
                            <Field
                                label="Konfirmasi password"
                                name="password_confirmation"
                                type="password"
                                value={password.password_confirmation}
                                error={passwordErrors.password_confirmation}
                                onChange={passwordChange}
                            />
                            <button type="submit" disabled={savingPassword} className="primary-action w-full sm:w-fit">
                                <KeyRound size={16} />
                                {savingPassword ? 'Memperbarui...' : 'Update password'}
                            </button>
                        </form>
                    </section>
                </div>
            </div>
        </AppLayout>
    );
}
