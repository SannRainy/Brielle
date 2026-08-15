import DashboardCharts from '@/components/admin/DashboardCharts';
import PageHeader from '@/components/PageHeader';
import AppLayout from '@/layouts/app-layout';
import { priorityColors, statusColors } from '@/lib/palette';
import { useTour } from '@/tour/TourProvider';
import { User as Auth } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { ArrowUpRight, Bug, CheckCircle2, FolderKanban, PlayCircle, ShieldCheck, Users } from 'lucide-react';
import { ReactNode } from 'react';

interface Props {
    auth: { user: Auth };
    userCount?: number;
    bugCount?: number;
    projectCount?: number;
    bugStatusStats?: { open?: number; in_progress?: number; resolved?: number; closed?: number };
    bugPriorityStats?: { low?: number; medium?: number; high?: number; critical?: number };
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
            <ArrowUpRight
                size={17}
                className="shrink-0 text-ink/35 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
            />
        </Link>
    );
}

export default function Dashboard({
    auth,
    userCount = 0,
    bugCount = 0,
    projectCount = 0,
    bugStatusStats = {},
    bugPriorityStats = {},
    bugTrends = {},
}: Props) {
    const { start } = useTour();
    const completed = (bugStatusStats.resolved ?? 0) + (bugStatusStats.closed ?? 0);
    const active = (bugStatusStats.open ?? 0) + (bugStatusStats.in_progress ?? 0);
    const completionRate = bugCount ? Math.min(100, Math.round((completed / bugCount) * 100)) : 0;
    const critical = bugPriorityStats.critical ?? 0;
    const statusData = [
        { name: 'Open', value: bugStatusStats.open ?? 0 },
        { name: 'In progress', value: bugStatusStats.in_progress ?? 0 },
        { name: 'Resolved', value: bugStatusStats.resolved ?? 0 },
        { name: 'Closed', value: bugStatusStats.closed ?? 0 },
    ];
    const priorityData = (['low', 'medium', 'high', 'critical'] as const).map((key) => ({
        name: key.charAt(0).toUpperCase() + key.slice(1),
        value: bugPriorityStats[key] ?? 0,
    }));
    const trendData = (bugTrends.labels ?? []).map((label, index) => ({ name: label, count: bugTrends.data?.[index] ?? 0 }));
    const runTour = () =>
        start(
            [
                { element: '[data-tour="stat-users"]', popover: { title: 'Pengguna', description: 'Seluruh akun aktif dalam workspace.' } },
                { element: '[data-tour="stat-bugs"]', popover: { title: 'Laporan bug', description: 'Total laporan yang tercatat.' } },
                { element: '[data-tour="chart-status"]', popover: { title: 'Status laporan', description: 'Distribusi workflow tiket.' } },
                { element: '[data-tour="chart-priority"]', popover: { title: 'Prioritas', description: 'Komposisi tingkat urgensi laporan.' } },
            ],
            { cursor: false, headerOffsetPx: 64 },
        );

    return (
        <AppLayout>
            <Head title="Admin Dashboard" />
            <div className="app-page">
                <PageHeader
                    eyebrow="Control room"
                    title={`Selamat datang, ${auth?.user?.name?.split(' ')[0] ?? 'Admin'}`}
                    description="Ringkasan operasional produk dan tim hari ini."
                    actions={
                        <button onClick={runTour} className="secondary-action">
                            <PlayCircle size={17} />
                            Panduan
                        </button>
                    }
                />

                <section className="feature-surface mb-5 grid lg:grid-cols-[1fr_340px]">
                    <div className="p-6 sm:p-7">
                        <div className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.18em] text-rust uppercase">
                            <ShieldCheck size={14} />
                            System health
                        </div>
                        <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                            <div>
                                <p className="font-serif text-5xl font-normal tracking-[-0.04em] sm:text-6xl">
                                    {completionRate}
                                    <span className="text-2xl text-rust">%</span>
                                </p>
                                <p className="mt-2 text-sm text-paper/45">laporan telah dituntaskan</p>
                            </div>
                            <div className="flex gap-6">
                                <div>
                                    <p className="font-serif text-3xl font-normal">{active}</p>
                                    <p className="text-xs text-paper/35">masih aktif</p>
                                </div>
                                <div>
                                    <p className="font-serif text-3xl font-normal text-rust">{critical}</p>
                                    <p className="text-xs text-paper/35">kritis</p>
                                </div>
                            </div>
                        </div>
                        <div className="mt-6 h-1 overflow-hidden bg-paper/10">
                            <div className="h-full bg-rust" style={{ width: `${completionRate}%` }} />
                        </div>
                    </div>
                    <div className="flex flex-col justify-center border-t border-paper/10 bg-paper/5 p-6 lg:border-t-0 lg:border-l">
                        <p className="font-serif text-xl font-medium">Fokus operasional</p>
                        <p className="mt-2 text-xs leading-5 text-paper/40">
                            {critical
                                ? `${critical} isu kritis perlu diprioritaskan oleh tim.`
                                : active
                                  ? `${active} laporan aktif sedang berada dalam workflow.`
                                  : 'Seluruh laporan sudah terkendali.'}
                        </p>
                        <Link href={route('bugs.index')} className="mt-5 inline-flex w-fit items-center gap-2 text-xs font-semibold text-rust">
                            Buka bug center <ArrowUpRight size={14} />
                        </Link>
                    </div>
                </section>

                <div className="mb-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                    <div data-tour="stat-users">
                        <Metric
                            icon={<Users size={20} />}
                            label="Pengguna"
                            value={userCount}
                            note="Semua role"
                            href={route('users.index')}
                            accent="bg-cream text-rust"
                        />
                    </div>
                    <div data-tour="stat-bugs">
                        <Metric
                            icon={<Bug size={20} />}
                            label="Total bug"
                            value={bugCount}
                            note={`${active} laporan aktif`}
                            href={route('bugs.index')}
                            accent="bg-skywash text-ink"
                        />
                    </div>
                    <div data-tour="stat-projects">
                        <Metric
                            icon={<FolderKanban size={20} />}
                            label="Project"
                            value={projectCount}
                            note="Workspace dipantau"
                            href={route('projects.index')}
                            accent="bg-cream text-ink"
                        />
                    </div>
                    <div data-tour="stat-resolved">
                        <Metric
                            icon={<CheckCircle2 size={20} />}
                            label="Dituntaskan"
                            value={completed}
                            note={`${completionRate}% completion`}
                            href={route('bugs.index', { status: 'resolved' })}
                            accent="bg-rust/10 text-rust"
                        />
                    </div>
                </div>

                <DashboardCharts
                    statusData={statusData}
                    priorityData={priorityData}
                    trendData={trendData}
                    STATUS_COLORS={[...statusColors]}
                    PRIORITY_COLORS={[...priorityColors]}
                />
            </div>
        </AppLayout>
    );
}
