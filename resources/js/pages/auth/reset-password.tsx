import PasswordInput from '@/components/PasswordInput';
import { Label } from '@/components/ui/label';
import AuthShell from '@/layouts/auth-shell';
import { Head, useForm } from '@inertiajs/react';
import { KeyRound } from 'lucide-react';
import { FormEvent } from 'react';

export default function ResetPassword({ token }: { token: string }) {
    const { data, setData, post, processing, errors } = useForm({ token, password: '', password_confirmation: '' });
    const submit = (event: FormEvent) => {
        event.preventDefault();
        post(route('password.reset'));
    };
    return (
        <>
            <Head title="Reset Password" />
            <AuthShell
                eyebrow="New credentials"
                title="Buat password baru."
                description="Gunakan password yang kuat dan berbeda dari password sebelumnya."
                backHref={route('login')}
                asideTitle="Amankan akun sebelum melanjutkan."
            >
                <form onSubmit={submit} className="space-y-5">
                    <div>
                        <Label htmlFor="password" className="form-label">
                            Password baru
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
                    <button type="submit" disabled={processing} className="primary-action h-12 w-full">
                        {processing ? 'Menyimpan...' : 'Simpan password baru'}
                        <KeyRound size={17} />
                    </button>
                </form>
            </AuthShell>
        </>
    );
}
