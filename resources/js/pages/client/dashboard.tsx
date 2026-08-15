import BugDetail from '@/components/BugDetail';
import DashboardCharts from '@/components/client/DashboardCharts';
import EmptyState from '@/components/EmptyState';
import { StatusBadge, StatusDot, statusMeta } from '@/components/IssueBadge';
import PageHeader from '@/components/PageHeader';
import AppLayout from '@/layouts/app-layout';
import { useTour } from '@/tour/TourProvider';
import { User } from '@/types';
import { Bug as BugType } from '@/types/bug';
import { Head, Link } from '@inertiajs/react';
import { ArrowUpRight, Bug, CheckCircle2, Clock3, Eye, FolderKanban, Plus, Radar } from 'lucide-react';
import { ReactNode, useEffect, useState } from 'react';

interface RecentBug {
    id: number;
    title: string;
    project: string;
    status: 'open' | 'in_progress' | 'resolved' | 'closed';
    full_bug?: BugType | null;
}
interface Props {
    auth: { user: User };
    stats?: { bugReported?: number; bugFixed?: number; activeProjects?: number };
    recentBugs?: RecentBug[];
    devLogs?: { id: number; title: string; description: string; icon: string }[];
    bugStatusStats?: { open?: number; in_progress?: number; resolved?: number; closed?: number };
    bugTrends?: { labels?: string[]; data?: number[] };
}

function Metric({
    icon,
    label,
    value,
    note,
    href,
    accent,
}: {
    icon: ReactNode;
    label: string;
    value: number;
    note: string;
    href: string;
    accent: string;
}) {
    return (
        <Link href={href} className="group surface-card flex min-h-32 items-center gap-4 p-5 transition hover:bg-panel">
            <span className={`grid h-12 w-12 shrink-0 place-items-center ${accent}`}>{icon}</span>
            <span className="min-w-0 flex-1">
                <span className="metric-value block">{value}</span>
                <span className="metric-label mt-1 block">{label}</span>
                <span className="mt-0.5 block truncate text-[11px] text-ink/35">{note}</span>
            </span>
            <ArrowUpRight size={17} className="text-ink/35 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
    );
}

export default function Dashboard({ auth, stats = {}, recentBugs = [], devLogs = [], bugStatusStats = {}, bugTrends = {} }: Props) {
    const [selected, setSelected] = useState<BugType | null>(null);
    const { start } = useTour();
    const total = stats.bugReported ?? 0;
    const fixed = stats.bugFixed ?? 0;
    const active = (bugStatusStats.open ?? 0) + (bugStatusStats.in_progress ?? 0);
    const rate = total ? Math.min(100, Math.round((fixed / total) * 100)) : 0;
    const statuses = [
        { key: 'open', label: 'Open', value: bugStatusStats.open ?? 0, color: 'var(--color-info)' },
        { key: 'in_progress', label: 'In progress', value: bugStatusStats.in_progress ?? 0, color: 'var(--color-rust)' },
        { key: 'resolved', label: 'Resolved', value: bugStatusStats.resolved ?? 0, color: 'var(--color-success)' },
        { key: 'closed', label: 'Closed', value: bugStatusStats.closed ?? 0, color: 'var(--color-muted)' },
    ];
    const trendData = (bugTrends.labels ?? []).map((label, index) => ({ name: label, count: bugTrends.data?.[index] ?? 0 }));
    const tour = () => {
        const key = `tour:client-dashboard:${auth?.user?.id ?? 'anon'}`;
        start(
            [
                { element: '[data-tour="health"]', popover: { title: 'Product health', description: 'Progress penyelesaian seluruh laporan.' } },
                { element: '[data-tour="recent-list"]', popover: { title: 'Laporan terbaru', description: 'Buka detail laporan terbaru.' } },
                { element: '[data-tour="dev-log"]', popover: { title: 'Aktivitas', description: 'Update terakhir dari tim pengembang.' } },
            ],
            { cursor: false, onDone: () => localStorage.setItem(key, 'done') },
        );
    };
    useEffect(() => {
        const key = `tour:client-dashboard:${auth?.user?.id ?? 'anon'}`;
        if (!localStorage.getItem(key)) tour();
    }, []);

    return (
        <AppLayout>
            <Head title="Client Dashboard" />
            <div className="app-page">
                <PageHeader
                    eyebrow="Product pulse"
                    title={`Halo, ${auth?.user?.name?.split(' ')[0] ?? 'Client'}`}
                    description="Pantau laporan dan progres produk tanpa kehilangan konteks."
                    actions={
                        <>
                            <button onClick={tour} className="secondary-action">
                                Panduan
                            </button>
                            <Link href={route('client.bugs.index')} className="primary-action">
                                <Plus size={17} />
                                Kelola laporan
                            </Link>
                        </>
                    }
                />
                <section data-tour="health" className="feature-surface mb-5 grid lg:grid-cols-[1fr_360px]">
                    <div className="p-6 sm:p-7">
                        <div className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.18em] text-rust uppercase">
                            <Radar size={14} />
                            Product health
                        </div>
                        <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                            <div>
                                <p className="font-serif text-5xl font-normal tracking-[-0.04em] sm:text-6xl">
                                    {rate}
                                    <span className="text-2xl">%</span>
                                </p>
                                <p className="mt-2 text-sm font-semibold text-paper/55">resolution progress</p>
                            </div>
                            <div className="flex gap-6">
                                <div>
                                    <p className="font-serif text-3xl font-normal">{active}</p>
                                    <p className="text-xs text-paper/55">laporan aktif</p>
                                </div>
                                <div>
                                    <p className="font-serif text-3xl font-normal">{fixed}</p>
                                    <p className="text-xs text-paper/55">dituntaskan</p>
                                </div>
                            </div>
                        </div>
                        <div className="mt-6 h-1 overflow-hidden bg-paper/10">
                            <div className="h-full bg-rust" style={{ width: `${rate}%` }} />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-px bg-paper/10 sm:grid-cols-4 lg:grid-cols-2">
                        {statuses.map((item) => (
                            <div key={item.key} className="bg-paper/5 p-4">
                                <div className="flex items-center gap-2">
                                    <i className="h-2 w-2 rounded-full" style={{ background: item.color }} />
                                    <span className="text-[10px] font-semibold tracking-[0.1em] text-paper/55 uppercase">{item.label}</span>
                                </div>
                                <p className="mt-2 font-serif text-3xl font-normal">{item.value}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <div className="mb-5 grid gap-5 sm:grid-cols-3">
                    <Metric
                        icon={<Bug size={20} />}
                        label="Total laporan"
                        value={total}
                        note={`${active} masih aktif`}
                        href={route('client.bugs.index')}
                        accent="bg-cream text-rust"
                    />
                    <Metric
                        icon={<CheckCircle2 size={20} />}
                        label="Dituntaskan"
                        value={fixed}
                        note={`${rate}% completion`}
                        href={route('client.bugs.index', { status: 'resolved' })}
                        accent="bg-rust/10 text-rust"
                    />
                    <Metric
                        icon={<FolderKanban size={20} />}
                        label="Project"
                        value={stats.activeProjects ?? 0}
                        note="Workspace dipantau"
                        href={route('client.project')}
                        accent="bg-skywash text-ink"
                    />
                </div>

                <div className="mb-5 grid gap-5 xl:grid-cols-[0.95fr_1.05fr]">
                    <DashboardCharts trendData={trendData} />
                    <section className="surface-card overflow-hidden" data-tour="recent-list">
                        <header className="section-header items-end p-5 sm:flex-row sm:p-6">
                            <div>
                                <p className="section-kicker">Latest reports</p>
                                <h3 className="section-heading text-xl">Laporan terbaru</h3>
                            </div>
                            <Link href={route('client.bugs.index')} className="text-xs font-semibold text-rust">
                                Lihat semua
                            </Link>
                        </header>
                        {recentBugs.length ? (
                            <div className="max-h-[308px] divide-y divide-ink/5 overflow-y-auto">
                                {recentBugs.slice(0, 6).map((bug) => {
                                    const meta = statusMeta[bug.status] ?? statusMeta.open;
                                    return (
                                        <div key={bug.id} className="flex items-center gap-3 p-4 hover:bg-cream/25">
                                            <StatusDot status={bug.status} />
                                            <div className="min-w-0 flex-1">
                                                <p className="truncate font-serif text-base font-medium">{bug.title}</p>
                                                <p className="mt-1 truncate text-[11px] text-ink/35">{bug.project}</p>
                                            </div>
                                            <span className="hidden sm:block">
                                                <StatusBadge status={bug.status} compact />
                                            </span>
                                            <button
                                                disabled={!bug.full_bug}
                                                onClick={() => bug.full_bug && setSelected(bug.full_bug)}
                                                className="grid h-9 w-9 shrink-0 place-items-center border border-ink/10 bg-panel hover:bg-rust hover:text-white disabled:opacity-30"
                                            >
                                                <Eye size={15} />
                                            </button>
                                        </div>
                                    );
                                })}
                            </div>
                        ) : (
                            <EmptyState
                                icon={Bug}
                                title="Belum ada laporan"
                                description="Laporan terbaru akan muncul di bagian ini."
                                variant="chart"
                            />
                        )}
                    </section>
                </div>

                <section className="surface-card overflow-hidden" data-tour="dev-log">
                    <header className="section-header p-5 sm:p-6">
                        <div>
                            <p className="section-kicker">Development activity</p>
                            <h3 className="section-heading text-xl">Update tim terbaru</h3>
                        </div>
                    </header>
                    {devLogs.length ? (
                        <div className="grid gap-px bg-ink/5 md:grid-cols-2 xl:grid-cols-3">
                            {devLogs.slice(0, 6).map((log) => (
                                <article key={log.id} className="bg-panel p-5">
                                    <div className="flex items-start gap-3">
                                        <span className="grid h-9 w-9 shrink-0 place-items-center bg-cream">
                                            <Clock3 size={16} />
                                        </span>
                                        <div>
                                            <p className="font-serif text-base font-medium">{log.title}</p>
                                            <p className="mt-2 text-xs leading-5 text-ink/35">{log.description}</p>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    ) : (
                        <EmptyState
                            icon={Clock3}
                            title="Belum ada update pengembangan"
                            description="Aktivitas tim akan muncul di bagian ini."
                            variant="section"
                        />
                    )}
                </section>
            </div>
            {selected && <BugDetail bug={selected} isOpen onClose={() => setSelected(null)} />}
        </AppLayout>
    );
}
