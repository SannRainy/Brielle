import FilterDropdown from '@/components/DropDown';
import PageHeader from '@/components/PageHeader';
import SearchInput from '@/components/SearchInput';
import UserDetail from '@/components/UserDetail';
import UserEditModal from '@/components/UserEditModal';
import AppLayout from '@/layouts/app-layout';
import { useTour } from '@/tour/TourProvider';
import { Head, Link, router } from '@inertiajs/react';
import { debounce } from 'lodash';
import { Edit, PlayCircle, Trash2, Users } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';

interface PageLink {
    url: string | null;
    label: string;
    active: boolean;
}
interface User {
    id: number;
    name: string;
    email: string;
    phone: string;
    asal: string;
    role: 'admin' | 'developer' | 'client';
}
interface Props {
    users: { data: User[]; links: PageLink[]; from: number; to: number; total: number };
    filters: { search: string; role: string };
    flash: { success?: string; error?: string };
}
const roles = [
    { value: 'admin', label: 'Admin' },
    { value: 'developer', label: 'Developer' },
    { value: 'client', label: 'Client' },
];
const roleStyle = { admin: 'border-rust/30 text-rust', developer: 'border-ink/20 text-ink/65', client: 'border-ink/15 bg-skywash text-ink' };

export default function UsersPage({ users, filters, flash }: Props) {
    const [search, setSearch] = useState(filters.search || '');
    const [role, setRole] = useState(filters.role || '');
    const [selected, setSelected] = useState<User | null>(null);
    const [editing, setEditing] = useState<User | null>(null);
    const { start } = useTour();
    const reload = useCallback(
        debounce((params: Record<string, string>) => router.get(route('users.index'), params, { preserveState: true, preserveScroll: true }), 300),
        [],
    );
    useEffect(() => {
        const params: Record<string, string> = {};
        if (search) params.search = search;
        if (role) params.role = role;
        reload(params);
        return () => reload.cancel();
    }, [search, role, reload]);
    const remove = (user: User) => {
        if (confirm(`Hapus pengguna ${user.name}?`)) router.delete(route('users.destroy', user.id), { preserveScroll: true });
    };
    const tour = () =>
        start(
            [
                { element: '[data-tour="search"]', popover: { title: 'Cari pengguna', description: 'Cari berdasarkan nama atau email.' } },
                { element: '[data-tour="role-filter"]', popover: { title: 'Filter role', description: 'Fokus pada role tertentu.' } },
                { element: '[data-tour="user-table"]', popover: { title: 'Direktori pengguna', description: 'Klik pengguna untuk membuka detail.' } },
            ],
            { cursor: false },
        );
    return (
        <AppLayout>
            <Head title="Manajemen Pengguna" />
            <div className="app-page">
                <PageHeader
                    eyebrow="People directory"
                    title="Manajemen pengguna"
                    description={`${users.total} akun terdaftar di seluruh workspace.`}
                    actions={
                        <button onClick={tour} className="secondary-action">
                            <PlayCircle size={17} />
                            Panduan
                        </button>
                    }
                />
                {(flash?.success || flash?.error) && (
                    <div
                        className={`mb-5 border p-4 text-sm font-semibold ${flash.error ? 'border-danger/30 bg-danger-soft text-danger' : 'border-ink/15 bg-skywash text-ink'}`}
                    >
                        {flash.error || flash.success}
                    </div>
                )}
                <section className="toolbar mb-5 md:grid md:grid-cols-[1fr_220px]" data-tour="search">
                    <SearchInput value={search} onChange={setSearch} placeholder="Cari nama atau email..." className="w-full" />
                    <div data-tour="role-filter">
                        <FilterDropdown options={roles} value={role} onChange={setRole} placeholder="Semua role" widthClassName="w-full" />
                    </div>
                </section>
                <section className="surface-card overflow-hidden" data-tour="user-table">
                    <div className="hidden overflow-x-auto lg:block">
                        <table className="data-table">
                            <thead>
                                <tr>
                                    {['Pengguna', 'Kontak', 'Asal', 'Role', 'Aksi'].map((h) => (
                                        <th key={h}>{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {users.data.map((user) => (
                                    <tr key={user.id} onClick={() => setSelected(user)} className="cursor-pointer">
                                        <td>
                                            <div className="flex items-center gap-3">
                                                <span className="grid h-10 w-10 place-items-center bg-cream font-serif text-lg">{user.name[0]}</span>
                                                <div>
                                                    <p className="font-serif text-base font-medium">{user.name}</p>
                                                    <p className="text-xs text-ink/35">#{user.id}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <p className="font-bold text-ink">{user.email}</p>
                                            <p className="text-xs text-ink/35">{user.phone || '-'}</p>
                                        </td>
                                        <td className="text-ink/55">{user.asal || '-'}</td>
                                        <td>
                                            <span
                                                className={`border px-3 py-1 text-[10px] font-semibold tracking-[0.08em] uppercase ${roleStyle[user.role]}`}
                                            >
                                                {user.role}
                                            </span>
                                        </td>
                                        <td>
                                            <div className="flex gap-1">
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        setEditing(user);
                                                    }}
                                                    className="grid h-9 w-9 place-items-center bg-paper hover:bg-rust hover:text-paper"
                                                >
                                                    <Edit size={15} />
                                                </button>
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        remove(user);
                                                    }}
                                                    className="grid h-9 w-9 place-items-center text-rust hover:bg-rust hover:text-paper"
                                                >
                                                    <Trash2 size={15} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <div className="divide-y divide-ink/5 lg:hidden">
                        {users.data.map((user) => (
                            <button key={user.id} onClick={() => setSelected(user)} className="flex w-full items-center gap-3 p-4 text-left">
                                <span className="grid h-11 w-11 shrink-0 place-items-center bg-ink font-serif text-xl text-paper">
                                    {user.name[0]}
                                </span>
                                <span className="min-w-0 flex-1">
                                    <span className="block truncate font-serif text-base font-medium">{user.name}</span>
                                    <span className="block truncate text-xs text-ink/35">{user.email}</span>
                                </span>
                                <span className={`border px-2.5 py-1 text-[10px] font-semibold tracking-[0.08em] uppercase ${roleStyle[user.role]}`}>
                                    {user.role}
                                </span>
                            </button>
                        ))}
                    </div>
                    {!users.data.length && (
                        <div className="grid min-h-64 place-items-center text-center">
                            <div>
                                <Users className="mx-auto text-ink/35" size={38} />
                                <p className="mt-4 font-serif text-xl">Pengguna tidak ditemukan</p>
                                <p className="mt-1 text-sm text-ink/35">Coba ubah pencarian atau filter.</p>
                            </div>
                        </div>
                    )}
                </section>
                {!!users.data.length && (
                    <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-xs font-bold text-ink/35">
                            Menampilkan {users.from}-{users.to} dari {users.total}
                        </p>
                        <div className="flex max-w-full gap-px overflow-x-auto border border-ink/10 bg-ink/10">
                            {users.links.map((link, i) =>
                                link.url ? (
                                    <Link
                                        key={`${link.label}-${i}`}
                                        href={link.url}
                                        className={`pagination-link ${link.active ? 'border-ink bg-ink text-paper' : ''}`}
                                        dangerouslySetInnerHTML={{ __html: link.label }}
                                    />
                                ) : null,
                            )}
                        </div>
                    </div>
                )}
            </div>
            {selected && <UserDetail user={selected} onClose={() => setSelected(null)} />}
            {editing && <UserEditModal user={editing} onClose={() => setEditing(null)} />}
        </AppLayout>
    );
}
