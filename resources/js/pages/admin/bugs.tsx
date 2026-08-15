import BugFormModal from '@/components/BugFormModal';
import EmptyState from '@/components/EmptyState';
import { PriorityBadge, priorityMeta, StatusBadge, StatusDot, statusMeta } from '@/components/IssueBadge';
import PageHeader from '@/components/PageHeader';
import AppLayout from '@/layouts/app-layout';
import { useTour } from '@/tour/TourProvider';
import { Head, router, useForm, usePage } from '@inertiajs/react';
import { debounce } from 'lodash';
import {
    Bug as BugIcon,
    CalendarDays,
    Edit3,
    Filter,
    FolderKanban,
    Paperclip,
    PlayCircle,
    Plus,
    RefreshCcw,
    Search,
    Trash2,
    UserRound,
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';

type Project = { id: number | string; name: string };
type User = { id: number | string; name: string; role: 'developer' | 'client' | 'admin' };
type Bug = {
    attachments: string[];
    id: string;
    title: string;
    description: string;
    priority: 'low' | 'medium' | 'high' | 'critical';
    status: 'open' | 'in_progress' | 'resolved' | 'closed';
    type: 'Tampilan' | 'Performa' | 'Fitur' | 'Keamanan' | 'Error' | 'Lainnya';
    project_id: string;
    reported_by: string;
    assigned_to?: string | null;
    resolved_at?: string | null;
    schedule_start_at?: string | null;
    due_at?: string | null;
    project?: Project;
    reporter?: User;
    assignee?: User;
};
type FormData = {
    title: string;
    description: string;
    priority: Bug['priority'];
    status: Bug['status'];
    type: Bug['type'] | '';
    attachments: (File | string | null)[];
    project_id: string | number;
    reported_by: string | number;
    assigned_to: string | number;
    resolved_at: string | null;
    due_at: string | null;
};
type Props = {
    bugs: Bug[];
    projects: Project[];
    users: User[];
    filters?: { search?: string; status?: string; project_id?: string; priority?: string; type?: string };
};

const bugTypes = ['Tampilan', 'Performa', 'Fitur', 'Keamanan', 'Error', 'Lainnya'];

export default function Bugs() {
    const { bugs = [], projects = [], users = [], filters: initial = {} } = usePage<Props>().props;
    const [modalOpen, setModalOpen] = useState(false);
    const [editing, setEditing] = useState<Bug | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [query, setQuery] = useState(initial.search || '');
    const [filters, setFilters] = useState({
        search: initial.search || '',
        status: initial.status || '',
        project_id: initial.project_id || '',
        priority: initial.priority || '',
        type: initial.type || '',
    });
    const { start } = useTour();
    const form = useForm<FormData>({
        title: '',
        description: '',
        priority: 'low',
        status: 'open',
        type: '',
        attachments: [],
        project_id: '',
        reported_by: '',
        assigned_to: '',
        resolved_at: null,
        due_at: null,
    });
    const updateSearch = useCallback(
        debounce((value: string) => setFilters((current) => ({ ...current, search: value })), 450),
        [],
    );
    useEffect(() => {
        const params = Object.fromEntries(Object.entries(filters).filter(([, value]) => value));
        router.get(route('bugs.index'), params, { preserveState: true, preserveScroll: true, replace: true, only: ['bugs', 'filters'] });
    }, [filters]);
    useEffect(() => () => updateSearch.cancel(), [updateSearch]);
    const setFilter = (key: keyof typeof filters, value: string) => setFilters((current) => ({ ...current, [key]: value }));
    const resetFilters = () => {
        setQuery('');
        setFilters({ search: '', status: '', project_id: '', priority: '', type: '' });
    };
    const openCreate = () => {
        setEditing(null);
        form.reset();
        form.setData('type', '');
        setModalOpen(true);
    };
    const openEdit = (bug: Bug) => {
        setEditing(bug);
        form.setData({
            title: bug.title,
            description: bug.description,
            priority: bug.priority,
            status: bug.status,
            type: bug.type,
            attachments: [],
            project_id: String(bug.project_id),
            reported_by: String(bug.reported_by),
            assigned_to: bug.assigned_to ? String(bug.assigned_to) : '',
            resolved_at: bug.resolved_at ?? null,
            due_at: bug.due_at ?? null,
        });
        setModalOpen(true);
    };
    const closeModal = () => {
        setModalOpen(false);
        setEditing(null);
    };
    const submit = (event: React.FormEvent) => {
        event.preventDefault();
        const options = {
            onSuccess: () => {
                form.reset();
                closeModal();
            },
            forceFormData: true,
        };
        if (editing) {
            form.transform((data) => ({ ...data, _method: 'PUT' }));
            form.post(route('bugs.update', editing.id), options);
        } else form.post(route('bugs.store'), options);
    };
    const remove = (bug: Bug) => {
        if (confirm(`Hapus laporan “${bug.title}”?`)) router.delete(route('bugs.destroy', bug.id), { preserveScroll: true });
    };
    const tour = () =>
        start(
            [
                {
                    element: '[data-tour="filter-bar"]',
                    popover: { title: 'Filter laporan', description: 'Cari dan fokus pada atribut laporan tertentu.' },
                },
                { element: '[data-tour="add-bug"]', popover: { title: 'Tambah bug', description: 'Buat laporan baru dan tentukan assignment.' } },
                {
                    element: '[data-tour="bug-grid"]',
                    popover: { title: 'Issue inventory', description: 'Ringkasan seluruh laporan dalam kartu terstruktur.' },
                },
            ],
            { cursor: false },
        );
    const activeFilters = Object.values(filters).filter(Boolean).length;
    const counts = {
        open: bugs.filter((bug) => bug.status === 'open').length,
        in_progress: bugs.filter((bug) => bug.status === 'in_progress').length,
        critical: bugs.filter((bug) => bug.priority === 'critical').length,
    };

    return (
        <AppLayout>
            <Head title="Manajemen Bug" />
            <div className="app-page">
                <PageHeader
                    eyebrow="Issue inventory"
                    title="Manajemen bug"
                    description={`${bugs.length} laporan tampil pada workspace Admin.`}
                    actions={
                        <>
                            <button onClick={tour} className="secondary-action">
                                <PlayCircle size={17} />
                                Panduan
                            </button>
                            <button data-tour="add-bug" onClick={openCreate} className="primary-action">
                                <Plus size={17} />
                                Tambah bug
                            </button>
                        </>
                    }
                />

                <div className="mb-5 grid grid-cols-3 border border-ink/15 bg-cream/45">
                    <div className="p-4 sm:p-5">
                        <p className="metric-value text-3xl">{counts.open}</p>
                        <p className="metric-label mt-1">Open</p>
                    </div>
                    <div className="border-x border-ink/15 p-4 sm:p-5">
                        <p className="metric-value text-3xl text-rust">{counts.in_progress}</p>
                        <p className="metric-label mt-1">In progress</p>
                    </div>
                    <div className="p-4 sm:p-5">
                        <p className="metric-value text-3xl text-rust">{counts.critical}</p>
                        <p className="metric-label mt-1">Critical</p>
                    </div>
                </div>

                <section data-tour="filter-bar" className="toolbar mb-5 block">
                    <div className="grid gap-3 lg:grid-cols-[minmax(240px,1fr)_repeat(4,minmax(130px,180px))_auto]">
                        <label className="relative">
                            <Search className="absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-ink/35" />
                            <input
                                value={query}
                                onChange={(event) => {
                                    setQuery(event.target.value);
                                    updateSearch(event.target.value);
                                }}
                                placeholder="Cari judul atau deskripsi..."
                                className="field-control pl-11"
                            />
                        </label>
                        <select value={filters.status} onChange={(event) => setFilter('status', event.target.value)} className="field-control px-3">
                            <option value="">Semua status</option>
                            {Object.entries(statusMeta).map(([value, meta]) => (
                                <option key={value} value={value}>
                                    {meta.label}
                                </option>
                            ))}
                        </select>
                        <select
                            value={filters.priority}
                            onChange={(event) => setFilter('priority', event.target.value)}
                            className="field-control px-3"
                        >
                            <option value="">Semua prioritas</option>
                            {Object.entries(priorityMeta).map(([value, meta]) => (
                                <option key={value} value={value}>
                                    {meta.label}
                                </option>
                            ))}
                        </select>
                        <select
                            value={filters.project_id}
                            onChange={(event) => setFilter('project_id', event.target.value)}
                            className="field-control px-3"
                        >
                            <option value="">Semua project</option>
                            {projects.map((project) => (
                                <option key={project.id} value={project.id}>
                                    {project.name}
                                </option>
                            ))}
                        </select>
                        <select value={filters.type} onChange={(event) => setFilter('type', event.target.value)} className="field-control px-3">
                            <option value="">Semua jenis</option>
                            {bugTypes.map((type) => (
                                <option key={type} value={type}>
                                    {type}
                                </option>
                            ))}
                        </select>
                        {activeFilters > 0 && (
                            <button onClick={resetFilters} className="secondary-action w-full lg:w-auto">
                                <RefreshCcw size={15} />
                                Reset
                            </button>
                        )}
                    </div>
                    {activeFilters > 0 && (
                        <p className="mt-3 flex items-center gap-2 text-[11px] font-bold text-ink/35">
                            <Filter size={13} />
                            {activeFilters} filter aktif
                        </p>
                    )}
                </section>

                <div data-tour="bug-grid" className="grid gap-px border border-ink/15 bg-ink/10">
                    {bugs.map((bug, index) => {
                        const status = statusMeta[bug.status];
                        const overdue = bug.due_at && ['open', 'in_progress'].includes(bug.status) && new Date(bug.due_at).getTime() < Date.now();
                        return (
                            <article key={bug.id} className="overflow-hidden bg-paper transition hover:bg-cream/20">
                                <div className="p-5 sm:p-6">
                                    <div className="flex items-start gap-3">
                                        <StatusDot status={bug.status} className="mt-1.5" />
                                        <div className="min-w-0 flex-1">
                                            <div className="flex flex-wrap items-start justify-between gap-2">
                                                <h2 className="min-w-0 flex-1 font-serif text-xl leading-6 font-medium">{bug.title}</h2>
                                                <div className="flex gap-1.5">
                                                    <span className="contents">
                                                        <PriorityBadge priority={bug.priority} />
                                                    </span>
                                                    <StatusBadge status={bug.status} compact />
                                                </div>
                                            </div>
                                            <p className="mt-2 line-clamp-2 text-sm leading-6 text-ink/55">
                                                {bug.description || 'Tidak ada deskripsi.'}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="mt-5 grid gap-3 border-y border-ink/10 bg-cream/25 p-4 text-xs sm:grid-cols-2">
                                        <span className="flex min-w-0 items-center gap-2 text-ink/55">
                                            <FolderKanban size={14} className="shrink-0 text-rust" />
                                            <b className="truncate text-ink">{bug.project?.name ?? 'Tanpa project'}</b>
                                        </span>
                                        <span className="flex min-w-0 items-center gap-2 text-ink/55">
                                            <UserRound size={14} className="shrink-0 text-rust" />
                                            <b className="truncate text-ink">{bug.assignee?.name ?? 'Belum ditugaskan'}</b>
                                        </span>
                                        <span className={`flex items-center gap-2 ${overdue ? 'font-semibold text-rust' : 'text-ink/55'}`}>
                                            <CalendarDays size={14} />
                                            {bug.due_at
                                                ? new Date(bug.due_at).toLocaleDateString('id-ID', {
                                                      day: 'numeric',
                                                      month: 'short',
                                                      year: 'numeric',
                                                  })
                                                : 'Tanpa deadline'}
                                            {overdue && ' · Overdue'}
                                        </span>
                                        <span className="flex items-center gap-2 text-ink/55">
                                            <BugIcon size={14} />
                                            {bug.type}
                                        </span>
                                    </div>
                                    {bug.attachments?.length > 0 && (
                                        <div className="mt-4 flex flex-wrap gap-2">
                                            {bug.attachments.map((file, attachmentIndex) => (
                                                <button
                                                    key={attachmentIndex}
                                                    onClick={() =>
                                                        /\.(png|jpe?g|gif|webp|bmp|svg)$/i.test(file) ? setPreview(file) : window.open(file, '_blank')
                                                    }
                                                    className="inline-flex items-center gap-1.5 bg-paper px-2.5 py-1.5 text-[10px] font-semibold text-ink/60 hover:bg-rust hover:text-paper"
                                                >
                                                    <Paperclip size={12} />
                                                    Lampiran {attachmentIndex + 1}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>
                                <footer className="flex items-center justify-between border-t border-ink/10 bg-cream/25 px-5 py-3">
                                    <span className="text-[10px] font-bold text-ink/35">#{String(index + 1).padStart(2, '0')}</span>
                                    <div className="flex gap-1">
                                        <button
                                            onClick={() => openEdit(bug)}
                                            className="inline-flex h-9 items-center gap-1.5 px-3 text-xs font-semibold text-ink/60 hover:bg-rust hover:text-paper"
                                        >
                                            <Edit3 size={14} />
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => remove(bug)}
                                            className="inline-flex h-9 items-center gap-1.5 px-3 text-xs font-semibold text-rust hover:bg-rust hover:text-paper"
                                        >
                                            <Trash2 size={14} />
                                            Hapus
                                        </button>
                                    </div>
                                </footer>
                            </article>
                        );
                    })}
                </div>
                {!bugs.length && (
                    <div className="surface-card border-dashed p-3">
                        <EmptyState
                            icon={BugIcon}
                            title="Laporan tidak ditemukan"
                            description="Ubah filter atau tambahkan bug baru."
                            variant="page"
                        />
                    </div>
                )}
            </div>
            <BugFormModal
                isOpen={modalOpen}
                onClose={closeModal}
                onSubmit={submit}
                isEditing={!!editing}
                form={form as any}
                projects={projects}
                users={users}
            />
            {preview && (
                <div className="fixed inset-0 z-50 grid place-items-center bg-ink/80 p-3 backdrop-blur-sm" onClick={() => setPreview(null)}>
                    <div
                        className="max-h-[90vh] w-full max-w-3xl overflow-auto border border-ink/15 bg-paper p-3"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <img src={preview} alt="Preview lampiran" className="max-h-[76vh] w-full object-contain" />
                        <button onClick={() => setPreview(null)} className="secondary-action mt-3 w-full">
                            Tutup
                        </button>
                    </div>
                </div>
            )}
        </AppLayout>
    );
}
