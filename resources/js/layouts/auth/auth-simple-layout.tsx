interface AuthSimpleLayoutProps {
    children: React.ReactNode;
}

export default function AuthSimpleLayout({ children }: AuthSimpleLayoutProps) {
    return (
        <div className="flex min-h-screen items-center justify-center px-4 sm:px-6 lg:px-8">
            <div className="w-full max-w-md">
                <div className="rounded-lg bg-panel px-6 py-8 shadow sm:px-10">{children}</div>
            </div>
        </div>
    );
}
