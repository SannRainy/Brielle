import PasswordInput from '@/components/PasswordInput';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AuthShell from '@/layouts/auth-shell';
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';
import { FormEvent } from 'react';

export default function Register() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        phone: '',
        asal: '',
        password: '',
        password_confirmation: '',
    });
    const submit = (event: FormEvent) => {
        event.preventDefault();
        post(route('register'));
    };
    const fields = [
        { id: 'name', label: 'Nama lengkap', type: 'text', placeholder: 'Nama Anda' },
        { id: 'email', label: 'Email', type: 'email', placeholder: 'nama@perusahaan.com' },
        { id: 'phone', label: 'Nomor WhatsApp', type: 'text', placeholder: '628xxxxxxxxxx' },
        { id: 'asal', label: 'Asal daerah', type: 'text', placeholder: 'Jakarta, Bandung, dll.' },
    ] as const;
    return (
        <>
            <Head title="Register" />
            <AuthShell
                eyebrow="Start collaborating"
                title="Buat akun Brielle."
                description="Lengkapi informasi berikut untuk mulai melaporkan dan memantau kualitas produk."
                asideTitle="Kualitas produk dimulai dari kolaborasi yang jelas."
            >
                <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
                    {fields.map((field) => (
                        <div key={field.id}>
                            <Label htmlFor={field.id} className="form-label">
                                {field.label}
                            </Label>
                            <Input
                                id={field.id}
                                type={field.type}
                                required
                                value={data[field.id]}
                                onChange={(e) => setData(field.id, e.target.value)}
                                placeholder={field.placeholder}
                                className="field-control mt-2"
                            />
                            {errors[field.id] && <p className="form-error">{errors[field.id]}</p>}
                        </div>
                    ))}
                    <div>
                        <Label htmlFor="password" className="form-label">
                            Password
                        </Label>
                        <PasswordInput
                            id="password"
                            required
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            error={errors.password}
                            className="field-control mt-2"
                        />
                    </div>
                    <div>
                        <Label htmlFor="password_confirmation" className="form-label">
                            Konfirmasi password
                        </Label>
                        <PasswordInput
                            id="password_confirmation"
                            required
                            value={data.password_confirmation}
                            onChange={(e) => setData('password_confirmation', e.target.value)}
                            error={errors.password_confirmation}
                            className="field-control mt-2"
                        />
                    </div>
                    <button type="submit" disabled={processing} className="primary-action mt-2 h-12 sm:col-span-2">
                        {processing ? 'Membuat akun...' : 'Buat akun'}
                        <ArrowRight size={17} />
                    </button>
                </form>
                <p className="mt-7 text-center text-sm text-ink/55">
                    Sudah punya akun?{' '}
                    <Link href={route('login')} className="font-semibold text-ink underline decoration-rust underline-offset-4">
                        Masuk
                    </Link>
                </p>
            </AuthShell>
        </>
    );
}
