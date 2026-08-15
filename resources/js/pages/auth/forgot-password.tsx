import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AuthShell from '@/layouts/auth-shell';
import { Head, useForm } from '@inertiajs/react';
import { Send } from 'lucide-react';
import { FormEvent } from 'react';

export default function ForgotPassword() {
    const { data, setData, post, processing, errors } = useForm({ identifier: '' });
    const submit = (event: FormEvent) => {
        event.preventDefault();
        post(route('password.request'));
    };
    return (
        <>
            <Head title="Lupa Password" />
            <AuthShell
                eyebrow="Account recovery"
                title="Pulihkan akses Anda."
                description="Masukkan email atau nomor WhatsApp. Kami akan mengirim kode OTP ke nomor yang terdaftar."
                backHref={route('login')}
                asideTitle="Akses kembali workspace dengan aman."
            >
                <form onSubmit={submit} className="space-y-5">
                    <div>
                        <Label htmlFor="identifier" className="form-label">
                            Email atau nomor WhatsApp
                        </Label>
                        <Input
                            id="identifier"
                            required
                            value={data.identifier}
                            onChange={(e) => setData('identifier', e.target.value)}
                            placeholder="email@example.com atau 628..."
                            className="field-control mt-2"
                        />
                        {errors.identifier && <p className="form-error">{errors.identifier}</p>}
                    </div>
                    <button type="submit" disabled={processing} className="primary-action h-12 w-full">
                        {processing ? 'Mengirim...' : 'Kirim kode OTP'}
                        <Send size={17} />
                    </button>
                </form>
            </AuthShell>
        </>
    );
}
