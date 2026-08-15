import { Link } from '@inertiajs/react';
import { PropsWithChildren } from 'react';

const navItems = [
    { title: 'Profile', href: '/settings/profile' },
    { title: 'Password', href: '/settings/password' },
    { title: 'Appearance', href: '/settings/appearance' },
];

export default function SettingsLayout({ children }: PropsWithChildren) {
    if (typeof window === 'undefined') return null;
    const currentPath = window.location.pathname;

    return (
        <div className="app-page">
            <div className="mb-9 border-b border-ink/15 pb-8">
                <p className="eyebrow">Account settings</p>
                <h1 className="serif-title mt-3 text-5xl">Settings</h1>
                <p className="mt-3 font-serif text-lg text-ink/55">Manage your profile and account settings.</p>
            </div>
            <div className="grid gap-5 lg:grid-cols-[220px_1fr]">
                <nav className="surface-card flex h-fit gap-1 overflow-x-auto p-2 lg:flex-col">
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`border-l-2 px-4 py-3 text-xs font-semibold tracking-[0.08em] whitespace-nowrap uppercase transition ${currentPath === item.href ? 'border-rust bg-ink text-paper' : 'border-transparent text-ink/50 hover:border-ink/20 hover:bg-cream/50 hover:text-ink'}`}
                        >
                            {item.title}
                        </Link>
                    ))}
                </nav>
                <section className="surface-card min-w-0 p-5 sm:p-7">{children}</section>
            </div>
        </div>
    );
}
