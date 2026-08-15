import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AuthShell from '@/layouts/auth-shell';
import { Head, Link, useForm } from '@inertiajs/react';
import { ShieldCheck } from 'lucide-react';
import { FormEvent } from 'react';

export default function VerifyOTP({ identifier = '' }: { identifier?: string | null }) {
    const safeIdentifier = identifier ?? '';
    const { data, setData, post, processing, errors } = useForm({ otp: '', identifier: safeIdentifier });
    const submit = (event: FormEvent) => {
        event.preventDefault();
        post(route('password.verify-otp'));
    };
    return (
        <>
            <Head title="Verifikasi OTP" />
            <AuthShell
                eyebrow="Identity check"
                title="Masukkan kode OTP."
                description={`Kode 6 digit telah dikirim ke WhatsApp Anda${safeIdentifier.includes('@') ? ' berdasarkan nomor pada akun tersebut' : ''}.`}
                backHref={route('password.request')}
                asideTitle="Satu langkah lagi untuk kembali ke workspace."
            >
                <form onSubmit={submit} className="space-y-5">
                    <div>
                        <Label htmlFor="otp" className="form-label">
                            Kode OTP
                        </Label>
                        <Input
                            id="otp"
                            inputMode="numeric"
                            maxLength={6}
                            required
                            value={data.otp}
                            onChange={(e) => setData('otp', e.target.value.replace(/\D/g, ''))}
                            placeholder="000000"
                            className="field-control mt-2 h-16 text-center font-serif text-3xl font-normal tracking-[0.45em]"
                        />
                        {errors.otp && <p className="form-error">{errors.otp}</p>}
                    </div>
                    <button type="submit" disabled={processing} className="primary-action h-12 w-full">
                        {processing ? 'Memverifikasi...' : 'Verifikasi kode'}
                        <ShieldCheck size={17} />
                    </button>
                </form>
                <p className="mt-7 text-center text-sm text-ink/55">
                    Tidak menerima kode?{' '}
                    <Link href={route('password.request')} className="font-semibold text-rust underline underline-offset-4">
                        Kirim ulang
                    </Link>
                </p>
            </AuthShell>
        </>
    );
}
