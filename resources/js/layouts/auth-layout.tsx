import AuthSimpleLayout from './auth/auth-simple-layout';

interface AuthLayoutProps {
    title: string;
    description?: string;
    children: React.ReactNode;
}

export default function AuthLayout({ children, title, description }: AuthLayoutProps) {
    return (
        <AuthSimpleLayout>
            <div className="w-full max-w-md space-y-6">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-ink">{title}</h2>
                    {description && <p className="mt-2 text-sm text-ink/55">{description}</p>}
                </div>
                {children}
            </div>
        </AuthSimpleLayout>
    );
}
