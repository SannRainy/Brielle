import AppearanceToggle from '@/components/appearance-toggle';
import { Link, router, usePage } from '@inertiajs/react';
import { Bell, Bug, File, Folder, LayoutDashboard, LogOut, MessageSquare, UserRound, Users } from 'lucide-react';
import { ReactNode, useEffect, useState } from 'react';

export interface User {
    id: string;
    name: string;
    email: string;
    role: string;
    phone: string;
    asal: string;
    profile_photo_path?: string;
}

const navItems = [
    { title: 'Overview', href: '/{role}/dashboard', icon: LayoutDashboard, roles: ['admin', 'client', 'developer'] },
    { title: 'Users', href: '/admin/users', icon: Users, roles: ['admin'] },
    { title: 'Bugs', href: '/admin/bugs', icon: Bug, roles: ['admin'] },
    { title: 'Projects', href: '/admin/project', icon: Folder, roles: ['admin'] },
    { title: 'Bugs', href: '/developer/bugs', icon: Bug, roles: ['developer'] },
    { title: 'Projects', href: '/client/project', icon: Folder, roles: ['client'] },
    { title: 'Bugs', href: '/client/bugs', icon: Bug, roles: ['client'] },
    { title: 'Board', href: '/developer/board', icon: File, roles: ['developer'] },
    { title: 'Support', href: '/customer-service', icon: MessageSquare, roles: ['client', 'developer'] },
    { title: 'Support', href: '/admin/customer-service', icon: MessageSquare, roles: ['admin'] },
];

export default function AppLayout({ children }: { children: ReactNode }) {
    const { props, url } = usePage<{ auth: { user: User | null }; unreadNotificationsCount?: number }>();
    const [unreadCount, setUnreadCount] = useState(props.unreadNotificationsCount ?? 0);
    const user = props.auth.user;
    const visibleNavItems = user
        ? navItems.filter((item) => item.roles.includes(user.role)).map((item) => ({ ...item, href: item.href.replace('{role}', user.role) }))
        : [];

    useEffect(() => {
        setUnreadCount(props.unreadNotificationsCount ?? 0);
    }, [props.unreadNotificationsCount]);

    useEffect(() => {
        if (!user) return;
        const refreshUnreadCount = () =>
            fetch('/notifications/unread-count')
                .then((response) => response.json())
                .then((data) => setUnreadCount(data.count))
                .catch(() => setUnreadCount(0));
        window.addEventListener('notifications:read', refreshUnreadCount);
        return () => window.removeEventListener('notifications:read', refreshUnreadCount);
    }, [user]);

    const isActive = (href: string) => url === href || (href.split('/').length > 3 && url.startsWith(`${href}/`));

    return (
        <div className="min-h-screen bg-canvas text-ink lg:grid lg:grid-cols-[230px_minmax(0,1fr)]">
            <aside className="fixed inset-y-0 left-0 z-40 hidden w-[230px] flex-col border-r border-ink/10 bg-paper px-6 py-8 text-ink lg:flex">
                <Link href={user ? `/${user.role}/dashboard` : '/'} className="flex items-center gap-3 text-lg font-semibold tracking-[0.18em]">
                    BRIELLE<span className="-ml-3 text-rust">.</span>
                </Link>

                <div className="mt-14">
                    <p className="mb-4 text-[9px] font-semibold tracking-[0.18em] text-ink/35 uppercase">Quality workspace</p>
                    <nav className="grid gap-1">
                        {visibleNavItems.map((item, index) => {
                            const active = isActive(item.href);
                            return (
                                <Link
                                    key={`${item.href}-${item.title}`}
                                    href={item.href}
                                    className={`group flex h-11 items-center gap-3 px-3 text-sm transition ${active ? 'bg-cream text-ink' : 'text-ink/50 hover:bg-ink/5 hover:text-ink'}`}
                                >
                                    <span className={`w-5 font-mono text-[9px] ${active ? 'text-rust' : 'text-ink/25'}`}>0{index + 1}</span>
                                    <span>{item.title}</span>
                                    {active && <span className="ml-auto h-1 w-1 bg-rust" />}
                                </Link>
                            );
                        })}
                    </nav>
                </div>

                {user && (
                    <div className="mt-auto border-t border-ink/15 pt-5">
                        <Link href="/profile" className="flex min-w-0 items-center gap-3 py-2">
                            {user.profile_photo_path ? (
                                <img src={`/${user.profile_photo_path}`} alt={user.name} className="h-9 w-9 object-cover" />
                            ) : (
                                <span className="grid h-9 w-9 shrink-0 place-items-center bg-ink font-serif text-lg text-paper">
                                    {user.name?.charAt(0)?.toUpperCase() ?? 'U'}
                                </span>
                            )}
                            <span className="min-w-0">
                                <strong className="block truncate text-xs font-semibold text-ink">{user.name}</strong>
                                <span className="block truncate text-[10px] text-ink/40">{user.email}</span>
                            </span>
                        </Link>
                        <div className="mt-3 flex border-t border-ink/10 pt-3">
                            <Link
                                href="/notification"
                                className="relative grid h-9 flex-1 place-items-center text-ink/45 hover:text-ink"
                                aria-label="Notifications"
                            >
                                <Bell size={16} />
                                {unreadCount > 0 && <span className="absolute top-1.5 right-[35%] h-1.5 w-1.5 rounded-full bg-rust" />}
                            </Link>
                            <button
                                onClick={() => router.post('/logout')}
                                className="grid h-9 flex-1 place-items-center text-ink/45 hover:text-ink"
                                aria-label="Logout"
                            >
                                <LogOut size={16} />
                            </button>
                        </div>
                    </div>
                )}
            </aside>

            <header className="fixed inset-x-0 top-0 z-30 flex h-18 items-center border-b border-ink/15 bg-paper/95 px-5 backdrop-blur lg:left-[230px] lg:px-8">
                <Link href={user ? `/${user.role}/dashboard` : '/'} className="text-base font-semibold tracking-[0.18em] lg:hidden">
                    BRIELLE<span className="text-rust">.</span>
                </Link>
                <div className="ml-auto flex items-center gap-1">
                    <AppearanceToggle />
                    <Link href="/notification" className="relative grid size-10 place-items-center lg:hidden" aria-label="Notifications">
                        <Bell size={18} />
                        {unreadCount > 0 && <span className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-rust" />}
                    </Link>
                    <Link href="/profile" className="grid size-10 place-items-center lg:hidden" aria-label="Profile">
                        <UserRound size={18} />
                    </Link>
                </div>
            </header>

            <main className="min-w-0 pt-18 pb-21 lg:col-start-2 lg:pb-0">{children}</main>

            <nav className="fixed inset-x-0 bottom-0 z-40 flex h-17 items-center overflow-x-auto border-t border-ink/10 bg-paper px-2 text-ink lg:hidden">
                {visibleNavItems.map((item) => {
                    const Icon = item.icon;
                    const active = isActive(item.href);
                    return (
                        <Link
                            key={`${item.href}-mobile`}
                            href={item.href}
                            className={`flex min-w-17 flex-1 flex-col items-center gap-1 py-2 text-[9px] ${active ? 'text-rust' : 'text-ink/40'}`}
                        >
                            <Icon size={17} />
                            <span>{item.title}</span>
                            <span className={`h-0.5 w-4 ${active ? 'bg-rust' : 'bg-transparent'}`} />
                        </Link>
                    );
                })}
                <button
                    onClick={() => router.post('/logout')}
                    className="flex min-w-17 flex-1 flex-col items-center gap-1 py-2 text-[9px] text-ink/40"
                >
                    <LogOut size={17} />
                    <span>Logout</span>
                    <span className="h-0.5 w-4" />
                </button>
            </nav>
        </div>
    );
}
