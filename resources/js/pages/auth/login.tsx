import PasswordInput from '@/components/PasswordInput';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AuthShell from '@/layouts/auth-shell';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';
import { FormEvent } from 'react';

export default function Login() {
    const { demoMode } = usePage<{ demoMode?: boolean }>().props;
    const { data, setData, post, processing, errors } = useForm({ email: '', password: '' });

    const handleSubmit = (event: FormEvent) => {
        event.preventDefault();
        post(route('login'));
    };

    return (
        <>
            <Head title="Log in" />
            <AuthShell
                eyebrow="Welcome back"
                title="Masuk ke workspace."
                description="Lanjutkan pekerjaan dan lihat apa yang perlu diselesaikan hari ini."
                asideTitle="Masalah yang jelas, rilis yang lebih tenang."
                asideText="Brielle menyatukan laporan, keputusan, dan progres tim dalam workspace quality yang terarah."
            >
                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                    <div>
                        <Label htmlFor="email" className="form-label">
                            Email
                        </Label>
                        <Input
                            id="email"
                            type="email"
                            autoComplete="email"
                            placeholder="nama@perusahaan.com"
                            required
                            value={data.email}
                            onChange={(event) => setData('email', event.target.value)}
                            className="mt-2 h-12"
                        />
                        {errors.email && <p className="form-error">{errors.email}</p>}
                    </div>
                    <div>
                        <div className="flex items-center justify-between">
                            <Label htmlFor="password" className="form-label">
                                Password
                            </Label>
                            <Link
                                href={route('password.request')}
                                className="text-[10px] font-semibold tracking-[0.1em] text-rust uppercase hover:text-ink"
                            >
                                Lupa password?
                            </Link>
                        </div>
                        <PasswordInput
                            id="password"
                            required
                            value={data.password}
                            onChange={(event) => setData('password', event.target.value)}
                            error={errors.password}
                            className="mt-2 h-12 rounded-none border-ink/20 bg-panel/45 px-3 shadow-none focus:border-ink focus:ring-0"
                        />
                    </div>
                    <button type="submit" disabled={processing} className="primary-action group h-12 w-full">
                        {processing ? 'Memuat...' : 'Masuk ke Brielle'}
                        {!processing && <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />}
                    </button>
                </form>

                <p className="mt-7 border-t border-ink/15 pt-5 text-center text-xs text-ink/50">
                    Belum punya akun?{' '}
                    <Link href={route('register')} className="font-semibold text-ink underline decoration-rust underline-offset-4">
                        Buat akun
                    </Link>
                </p>

                {demoMode && (
                    <div className="mt-6 border border-ink/20 bg-panel/45 p-4">
                        <p className="font-mono text-[9px] font-semibold tracking-[0.14em] text-rust uppercase">
                            Preview Demo (Tanpa Login)
                        </p>
                        <p className="mt-1 text-xs text-ink/60">
                            Masuk langsung ke workspace berdasarkan peran untuk mencoba fitur:
                        </p>
                        <div className="mt-3 grid grid-cols-3 gap-2">
                            <a
                                href="/demo/admin"
                                className="flex h-10 items-center justify-center border border-ink/20 bg-paper font-mono text-[10px] font-semibold tracking-[0.1em] uppercase transition hover:border-rust hover:text-rust"
                            >
                                Admin
                            </a>
                            <a
                                href="/demo/developer"
                                className="flex h-10 items-center justify-center border border-ink/20 bg-paper font-mono text-[10px] font-semibold tracking-[0.1em] uppercase transition hover:border-rust hover:text-rust"
                            >
                                Developer
                            </a>
                            <a
                                href="/demo/client"
                                className="flex h-10 items-center justify-center border border-ink/20 bg-paper font-mono text-[10px] font-semibold tracking-[0.1em] uppercase transition hover:border-rust hover:text-rust"
                            >
                                Client
                            </a>
                        </div>
                    </div>
                )}
            </AuthShell>
        </>
    );
}
