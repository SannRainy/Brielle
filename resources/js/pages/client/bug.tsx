import BugDetail from '@/components/BugDetail';
import BugFormModal from '@/components/BugReportModal';
import EmptyState from '@/components/EmptyState';
import { PriorityBadge, StatusBadge, StatusDot, statusMeta } from '@/components/IssueBadge';
import PageHeader from '@/components/PageHeader';
import { useInfiniteScroll } from '@/hooks/use-infinite-scroll';
import AppLayout from '@/layouts/app-layout';
import { useTour } from '@/tour/TourProvider';
import type { Bug } from '@/types/bug';
import { Head, useForm, usePage } from '@inertiajs/react';
import { Bug as BugIcon, CheckCircle2, Eye, Filter, FolderKanban, Loader2, Plus, RefreshCcw, Search, UserRound } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';

type Project = { id: number; name: string };
type User = { id: number; name: string; role: 'developer' | 'client' | 'admin' };
type Props = { bugs: Bug[]; projects: Project[]; users: User[] };
export type BugFormData = {
    title: string;
    description: string;
    priority: 'low' | 'medium' | 'high' | 'critical';
    status: 'open' | 'in_progress' | 'resolved' | 'closed';
    attachments: File[];
    project_id: string;
    assigned_to: string;
};
type Status = 'all' | Bug['status'];

export default function Bugs() {
    const { bugs: initial = [], projects = [], users = [] } = usePage<Props>().props;
    const [modalOpen, setModalOpen] = useState(false);
    const [detail, setDetail] = useState<Bug | null>(null);
    const [filterOpen, setFilterOpen] = useState(false);
    const [status, setStatus] = useState<Status>('all');
    const [projectId, setProjectId] = useState('');
    const [assigneeId, setAssigneeId] = useState('');
    const [query, setQuery] = useState('');
    const { start } = useTour();
    const {
        data: bugs,
        loading,
        hasMore,
        loadMore,
        resetData,
    } = useInfiniteScroll({
        initialData: initial,
        endpoint: route('client.bugs.index'),
        threshold: 300,
        enabled: status === 'all' && !projectId && !assigneeId && !query,
    });
    useEffect(() => {
        if (status !== 'all' || projectId || assigneeId || query) resetData(initial);
    }, [status, projectId, assigneeId, query, initial, resetData]);
    const form = useForm<BugFormData>({
        title: '',
        description: '',
        priority: 'low',
        status: 'open',
        attachments: [],
        project_id: '',
        assigned_to: '',
    });
    const filtered = useMemo(
        () =>
            bugs.filter(
                (bug) =>
                    (status === 'all' || bug.status === status) &&
                    (!projectId || String(bug.project?.id) === projectId) &&
                    (!assigneeId || String(bug.assignee?.id) === assigneeId) &&
                    (!query.trim() ||
                        bug.title.toLowerCase().includes(query.toLowerCase()) ||
                        (bug.project?.name ?? '').toLowerCase().includes(query.toLowerCase())),
            ),
        [bugs, status, projectId, assigneeId, query],
    );
    const activeFilters = [status !== 'all', projectId, assigneeId, query].filter(Boolean).length;
    const resetFilters = () => {
        setStatus('all');
        setProjectId('');
        setAssigneeId('');
        setQuery('');
    };
    const closeForm = () => {
        setModalOpen(false);
        form.reset();
    };
    const submit = (event: React.FormEvent) => {
        event.preventDefault();
        form.transform((data) => ({
            ...data,
            description: data.description || '-',
            priority: data.priority || 'low',
            status: data.status || 'open',
            assigned_to: data.assigned_to || '',
        }));
        form.post(route('client.bugs.store'), { onSuccess: closeForm, forceFormData: true });
    };
    const tour = () =>
        start(
            [
                { element: '[data-tour="add-bug"]', popover: { title: 'Tambah laporan', description: 'Laporkan masalah baru kepada tim.' } },
                {
                    element: '[data-tour="filter-panel"]',
                    popover: { title: 'Filter laporan', description: 'Cari berdasarkan status, project, atau assignee.' },
                },
                {
                    element: '[data-tour="report-feed"]',
                    popover: { title: 'Report feed', description: 'Semua laporan tampil dalam struktur yang sama di setiap perangkat.' },
                },
            ],
            { cursor: false },
        );
    const counts = {
        active: filtered.filter((bug) => ['open', 'in_progress'].includes(bug.status)).length,
        completed: filtered.filter((bug) => ['resolved', 'closed'].includes(bug.status)).length,
    };

    return (
        <AppLayout>
            <Head title="Manajemen Bug" />
            <div className="app-page">
                <PageHeader
                    eyebrow="Product reports"
                    title="Laporan bug"
                    description="Pantau progres setiap laporan dalam satu feed yang konsisten."
                    actions={
                        <>
                            <button onClick={tour} className="secondary-action">
                                Panduan
                            </button>
                            <button
                                data-tour="add-bug"
                                onClick={() => {
                                    form.reset();
                                    setModalOpen(true);
                                }}
                                className="primary-action"
                            >
                                <Plus size={17} />
                                Tambah laporan
                            </button>
                        </>
                    }
                />

                <div className="mb-5 grid grid-cols-3 border border-ink/15 bg-cream/45">
                    <div className="p-4 sm:p-5">
                        <p className="metric-value text-3xl">{filtered.length}</p>
                        <p className="metric-label mt-1">Ditampilkan</p>
                    </div>
                    <div className="border-x border-ink/15 p-4 sm:p-5">
                        <p className="metric-value text-3xl text-rust">{counts.active}</p>
                        <p className="metric-label mt-1">Aktif</p>
                    </div>
                    <div className="p-4 sm:p-5">
                        <p className="metric-value text-3xl">{counts.completed}</p>
                        <p className="metric-label mt-1">Selesai</p>
                    </div>
                </div>

                <section data-tour="filter-panel" className="surface-card mb-5 overflow-hidden">
                    <div className="toolbar border-0">
                        <label className="relative min-w-0 flex-1">
                            <Search className="absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-ink/35" />
                            <input
                                value={query}
                                onChange={(event) => setQuery(event.target.value)}
                                placeholder="Cari judul atau project..."
                                className="field-control pl-11"
                            />
                        </label>
                        <div className="flex max-w-full gap-px overflow-x-auto border border-ink/10 bg-ink/10">
                            {(
                                [
                                    ['all', 'Semua'],
                                    ['open', 'Open'],
                                    ['in_progress', 'Progress'],
                                    ['resolved', 'Resolved'],
                                    ['closed', 'Closed'],
                                ] as [Status, string][]
                            ).map(([value, label]) => (
                                <button
                                    key={value}
                                    onClick={() => setStatus(value)}
                                    className={`min-h-10 bg-paper px-3 text-xs font-semibold whitespace-nowrap ${status === value ? 'bg-ink text-paper' : 'text-ink/55 hover:bg-cream'}`}
                                >
                                    {label}
                                </button>
                            ))}
                        </div>
                        <button
                            onClick={() => setFilterOpen((value) => !value)}
                            className={`secondary-action w-full lg:w-auto ${filterOpen || activeFilters > (status !== 'all' ? 1 : 0) ? 'border-rust bg-rust text-paper' : ''}`}
                        >
                            <Filter size={15} />
                            Filter
                            {activeFilters > 0 && (
                                <span className="grid h-5 min-w-5 place-items-center bg-ink px-1 text-[10px] text-paper">{activeFilters}</span>
                            )}
                        </button>
                    </div>
                    {filterOpen && (
                        <div className="grid gap-3 border-t border-ink/10 bg-cream/25 p-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_auto]">
                            <select value={projectId} onChange={(event) => setProjectId(event.target.value)} className="field-control px-3">
                                <option value="">Semua project</option>
                                {projects.map((project) => (
                                    <option key={project.id} value={project.id}>
                                        {project.name}
                                    </option>
                                ))}
                            </select>
                            <select value={assigneeId} onChange={(event) => setAssigneeId(event.target.value)} className="field-control px-3">
                                <option value="">Semua assignee</option>
                                {users
                                    .filter((user) => user.role === 'developer')
                                    .map((user) => (
                                        <option key={user.id} value={user.id}>
                                            {user.name}
                                        </option>
                                    ))}
                            </select>
                            {activeFilters > 0 && (
                                <button onClick={resetFilters} className="secondary-action w-full sm:col-span-2 lg:col-span-1 lg:w-auto">
                                    <RefreshCcw size={15} />
                                    Reset semua
                                </button>
                            )}
                        </div>
                    )}
                </section>

                <section data-tour="report-feed" className="surface-card overflow-hidden">
                    <header className="section-header items-end p-5 sm:flex-row sm:p-6">
                        <div>
                            <p className="section-kicker">Report feed</p>
                            <h2 className="section-heading text-xl">Semua laporan</h2>
                        </div>
                        <span className="border border-ink/10 bg-cream/50 px-3 py-1 text-xs font-semibold text-ink/55">{filtered.length} item</span>
                    </header>
                    <div className="divide-y divide-ink/5">
                        {filtered.map((bug, index) => {
                            const statusStyle = statusMeta[bug.status as keyof typeof statusMeta];
                            return (
                                <article
                                    key={bug.id}
                                    className="group grid gap-4 p-5 transition hover:bg-cream/25 lg:grid-cols-[minmax(0,1fr)_160px_150px_120px_auto] lg:items-center"
                                >
                                    <div className="flex min-w-0 items-start gap-3">
                                        <StatusDot status={bug.status as keyof typeof statusMeta} className="mt-1.5" />
                                        <div className="min-w-0">
                                            <h3 className="truncate font-serif text-base font-medium group-hover:text-rust">{bug.title}</h3>
                                            <p className="mt-1 line-clamp-1 text-xs text-ink/35">{bug.description || 'Tidak ada detail tambahan.'}</p>
                                            <div className="mt-3 flex flex-wrap gap-2 lg:hidden">
                                                <StatusBadge status={bug.status as keyof typeof statusMeta} compact />
                                                <PriorityBadge priority={bug.priority as 'low' | 'medium' | 'high' | 'critical'} variant="text" />
                                            </div>
                                        </div>
                                    </div>
                                    <span className="hidden min-w-0 items-center gap-2 text-xs font-bold text-ink/55 lg:flex">
                                        <FolderKanban size={14} className="shrink-0 text-rust" />
                                        <span className="truncate">{bug.project?.name ?? 'Tanpa project'}</span>
                                    </span>
                                    <span className="hidden min-w-0 items-center gap-2 text-xs font-bold text-ink/55 lg:flex">
                                        <UserRound size={14} className="shrink-0 text-rust" />
                                        <span className="truncate">{bug.assignee?.name ?? 'Belum ditugaskan'}</span>
                                    </span>
                                    <div className="hidden lg:block">
                                        <StatusBadge status={bug.status as keyof typeof statusMeta} compact />
                                        <div className="mt-2">
                                            <PriorityBadge priority={bug.priority as 'low' | 'medium' | 'high' | 'critical'} variant="text" />
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between gap-3 lg:justify-end">
                                        <div className="flex min-w-0 gap-4 text-xs text-ink/35 lg:hidden">
                                            <span className="truncate">{bug.project?.name ?? 'Tanpa project'}</span>
                                            <span className="truncate">{bug.assignee?.name ?? 'Belum ditugaskan'}</span>
                                        </div>
                                        <button
                                            data-tour={index === 0 ? 'row-view' : undefined}
                                            onClick={() => setDetail(bug)}
                                            className="secondary-action min-h-9 shrink-0 px-3"
                                        >
                                            <Eye size={15} />
                                            Detail
                                        </button>
                                    </div>
                                </article>
                            );
                        })}
                        {!filtered.length && (
                            <EmptyState
                                icon={BugIcon}
                                title="Laporan tidak ditemukan"
                                description="Ubah filter atau buat laporan baru."
                                variant="page"
                            />
                        )}
                    </div>
                    {status === 'all' && !projectId && !assigneeId && !query && filtered.length > 0 && (
                        <footer className="flex justify-center border-t border-ink/10 bg-cream/25 p-4">
                            {loading ? (
                                <span className="flex items-center gap-2 text-xs font-bold text-ink/35">
                                    <Loader2 size={15} className="animate-spin" />
                                    Memuat laporan...
                                </span>
                            ) : hasMore ? (
                                <button onClick={loadMore} className="secondary-action">
                                    <Plus size={15} />
                                    Muat lebih banyak
                                </button>
                            ) : (
                                <span className="flex items-center gap-2 text-xs font-semibold text-rust">
                                    <CheckCircle2 size={15} />
                                    Semua laporan telah dimuat
                                </span>
                            )}
                        </footer>
                    )}
                </section>
            </div>
            <BugFormModal
                isOpen={modalOpen}
                onClose={closeForm}
                onSubmit={submit}
                isEditing={false}
                form={{ data: form.data, setData: form.setData, errors: form.errors, processing: form.processing }}
                projects={projects}
                users={users}
                editingBug={null}
            />
            {detail && <BugDetail bug={detail} isOpen onClose={() => setDetail(null)} />}
        </AppLayout>
    );
}
