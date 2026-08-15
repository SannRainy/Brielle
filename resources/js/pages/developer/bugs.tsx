import BugDetail from '@/components/BugDetail';
import EmptyState from '@/components/EmptyState';
import { PriorityBadge, StatusBadge } from '@/components/IssueBadge';
import PageHeader from '@/components/PageHeader';
import AppLayout from '@/layouts/app-layout';
import { useTour } from '@/tour/TourProvider';
import type { Bug as BugType } from '@/types/bug';
import { Head, usePage } from '@inertiajs/react';
import axios from 'axios';
import { CheckCircle2, CircleDot, Eye, LoaderCircle, PlayCircle, Search, Wrench } from 'lucide-react';
import { useMemo, useState } from 'react';

type Bug = BugType & { due_at?: string | null; schedule_start_at?: string | null };
type Filter = 'all' | 'open' | 'in_progress' | 'resolved';

export default function DeveloperBugsPage() {
    const { bugs = [], stats = { assigned: 0, in_progress: 0, resolved: 0 } } = usePage<{
        bugs?: Bug[];
        stats?: { assigned: number; in_progress: number; resolved: number };
    }>().props;
    const [loading, setLoading] = useState(false);
    const [open, setOpen] = useState(false);
    const [selected, setSelected] = useState<Bug | null>(null);
    const [filter, setFilter] = useState<Filter>('all');
    const [query, setQuery] = useState('');
    const { start } = useTour();
    const filtered = useMemo(
        () =>
            bugs.filter(
                (bug) =>
                    (filter === 'all' || bug.status === filter) &&
                    (!query.trim() ||
                        bug.title.toLowerCase().includes(query.toLowerCase()) ||
                        (bug.project?.name ?? '').toLowerCase().includes(query.toLowerCase())),
            ),
        [bugs, filter, query],
    );
    const show = async (id: string | number) => {
        setLoading(true);
        try {
            const { data } = await axios.get(`/developer/bugs/${id}`);
            setSelected(data.bug);
            setOpen(true);
        } finally {
            setLoading(false);
        }
    };
    const tour = () =>
        start(
            [
                { element: '#dev-bugs-kpi', popover: { title: 'Ringkasan tugas', description: 'Workload berdasarkan status.' } },
                { element: '#dev-bugs-filter', popover: { title: 'Filter tiket', description: 'Cari dan fokus pada status tertentu.' } },
                { element: '#dev-bugs-table', popover: { title: 'Daftar tiket', description: 'Buka detail untuk melihat konteks lengkap.' } },
            ],
            { cursor: false },
        );
    const cards = [
        { label: 'Baru ditugaskan', value: stats.assigned, icon: CircleDot, tone: 'bg-skywash text-ink' },
        { label: 'Sedang dikerjakan', value: stats.in_progress, icon: Wrench, tone: 'bg-cream text-rust' },
        { label: 'Selesai', value: stats.resolved, icon: CheckCircle2, tone: 'bg-rust/10 text-rust' },
    ];
    return (
        <AppLayout>
            <Head title="Bug Developer" />
            <div className="app-page">
                <PageHeader
                    eyebrow="Assigned tickets"
                    title="Ruang kerja bug"
                    description="Prioritaskan, periksa due date, dan buka konteks lengkap setiap laporan."
                    actions={
                        <button onClick={tour} className="secondary-action">
                            <PlayCircle size={17} />
                            Panduan
                        </button>
                    }
                />
                <div id="dev-bugs-kpi" className="mb-5 grid gap-4 sm:grid-cols-3">
                    {cards.map(({ label, value, icon: Icon, tone }) => (
                        <div key={label} className="surface-card flex items-center gap-4 p-5">
                            <span className={`grid h-11 w-11 place-items-center ${tone}`}>
                                <Icon size={19} />
                            </span>
                            <div>
                                <p className="metric-value text-3xl">{value}</p>
                                <p className="metric-label mt-1">{label}</p>
                            </div>
                        </div>
                    ))}
                </div>
                <section className="surface-card overflow-hidden">
                    <div id="dev-bugs-filter" className="toolbar grid border-x-0 border-t-0 lg:grid-cols-[1fr_auto]">
                        <label className="relative">
                            <Search className="absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-ink/35" />
                            <input
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Cari tiket atau project..."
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
                                ] as [Filter, string][]
                            ).map(([value, label]) => (
                                <button
                                    key={value}
                                    onClick={() => setFilter(value)}
                                    className={`min-h-10 bg-paper px-3 text-xs font-semibold whitespace-nowrap ${filter === value ? 'bg-ink text-paper' : 'text-ink/55 hover:bg-cream'}`}
                                >
                                    {label}
                                </button>
                            ))}
                        </div>
                    </div>
                    {loading && (
                        <div className="flex items-center gap-2 border-b border-rust/20 bg-rust/5 px-5 py-3 text-xs font-semibold text-rust">
                            <LoaderCircle size={15} className="animate-spin" />
                            Memuat detail...
                        </div>
                    )}
                    <div id="dev-bugs-table" className="divide-y divide-ink/5">
                        {filtered.map((bug) => {
                            const overdue = bug.due_at && new Date(bug.due_at).getTime() < Date.now() && !['resolved', 'closed'].includes(bug.status);
                            return (
                                <article
                                    key={bug.id}
                                    className="grid gap-4 p-5 transition hover:bg-cream/25 xl:grid-cols-[minmax(0,1fr)_140px_120px_150px_auto] xl:items-center"
                                >
                                    <div className="min-w-0">
                                        <h3 className="truncate font-serif text-base font-medium">{bug.title}</h3>
                                        <p className="mt-1 truncate text-xs text-ink/35">
                                            {bug.project?.name ?? 'Tanpa project'} · {bug.reporter?.name ?? '-'}
                                        </p>
                                    </div>
                                    <PriorityBadge priority={bug.priority as 'low' | 'medium' | 'high' | 'critical'} variant="text" />
                                    <StatusBadge status={bug.status as 'open' | 'in_progress' | 'resolved' | 'closed'} />
                                    <div>
                                        <p className={`text-xs font-semibold ${overdue ? 'text-rust' : 'text-ink/55'}`}>
                                            {bug.due_at ? new Date(bug.due_at).toLocaleDateString('id-ID') : 'Tanpa due date'}
                                        </p>
                                        {overdue && <p className="mt-1 text-[10px] font-semibold tracking-[0.1em] text-rust uppercase">Overdue</p>}
                                    </div>
                                    <button onClick={() => show(bug.id)} disabled={loading} className="secondary-action w-full px-3 xl:w-auto">
                                        <Eye size={15} />
                                        Detail
                                    </button>
                                </article>
                            );
                        })}
                        {!filtered.length && (
                            <EmptyState icon={CircleDot} title="Tidak ada tiket" description="Ubah filter atau kata kunci." variant="page" />
                        )}
                    </div>
                </section>
            </div>
            <BugDetail
                isOpen={open}
                onClose={() => {
                    setOpen(false);
                    setSelected(null);
                }}
                bug={selected}
            />
        </AppLayout>
    );
}
