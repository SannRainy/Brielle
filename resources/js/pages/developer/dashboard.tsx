import EmptyState from '@/components/EmptyState';
import { PriorityBadge, StatusBadge } from '@/components/IssueBadge';
import PageHeader from '@/components/PageHeader';
import AppLayout from '@/layouts/app-layout';
import { palette } from '@/lib/palette';
import { useTour } from '@/tour/TourProvider';
import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowRight, Bug, CheckCircle2, CircleDot, Clock3, Columns3, PlayCircle, Wrench } from 'lucide-react';
import { ReactNode } from 'react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

type BugItem = {
    id: number;
    title: string;
    priority: string;
    status: string;
    project: string;
    reporter: string;
    assignee: string;
    created_at: string;
};
type Props = {
    bugCountFromClients: number;
    bugDetails: BugItem[];
    bugStatusStats: { open: number; in_progress: number; resolved: number; closed?: number };
    weeklyResolved: { labels: string[]; counts: number[] };
    avgLeadHours: number;
};

function Metric({ icon, label, value, note, accent }: { icon: ReactNode; label: string; value: string | number; note: string; accent: string }) {
    return (
        <div className="surface-card p-5">
            <div className="flex items-center justify-between">
                <span className={`grid h-10 w-10 place-items-center ${accent}`}>{icon}</span>
                <span className="text-[10px] font-semibold tracking-[0.14em] text-rust uppercase">Live</span>
            </div>
            <p className="metric-value mt-5">{value}</p>
            <p className="metric-label mt-2">{label}</p>
            <p className="mt-1 text-xs text-ink/35">{note}</p>
        </div>
    );
}

export default function Dashboard() {
    const {
        bugCountFromClients,
        bugDetails = [],
        bugStatusStats = { open: 0, in_progress: 0, resolved: 0 },
        weeklyResolved = { labels: [], counts: [] },
        avgLeadHours = 0,
    } = usePage<Props>().props;
    const { start } = useTour();
    const total = bugCountFromClients || bugDetails.length;
    const completionRate = total ? Math.round(((bugStatusStats.resolved ?? 0) / total) * 100) : 0;
    const weeklyData = weeklyResolved.labels.map((label, index) => ({ name: label, selesai: weeklyResolved.counts[index] ?? 0 }));
    const recentBugs = bugDetails.slice(0, 7);
    const statusRows = [
        { label: 'Open', value: bugStatusStats.open ?? 0, color: palette.info },
        { label: 'In progress', value: bugStatusStats.in_progress ?? 0, color: palette.rust },
        { label: 'Resolved', value: bugStatusStats.resolved ?? 0, color: palette.success },
    ];

    const runTour = () =>
        start(
            [
                {
                    element: '#dev-stat-cards',
                    popover: { title: 'Gambaran Umum', description: 'Ringkasan pekerjaan aktif dan performa penyelesaian.' },
                },
                { element: '#dev-bug-chart', popover: { title: 'Produktivitas', description: 'Tren bug yang diselesaikan setiap minggu.' } },
                {
                    element: '#dev-activity-list',
                    popover: { title: 'Antrean Terbaru', description: 'Tiket terbaru yang membutuhkan perhatian tim.' },
                },
            ],
            { cursor: false },
        );

    return (
        <AppLayout>
            <Head title="Developer Dashboard" />
            <div className="app-page">
                <PageHeader
                    eyebrow="Build desk"
                    title="Developer workbench"
                    description="Kelola workload, ritme penyelesaian, dan antrean tiket terbaru."
                    actions={
                        <>
                            <button onClick={runTour} className="secondary-action">
                                <PlayCircle size={17} />
                                Panduan
                            </button>
                            <Link href={route('developer.board')} className="primary-action">
                                <Columns3 size={17} />
                                Buka board
                            </Link>
                        </>
                    }
                />

                <section className="feature-surface relative mb-5 p-6 sm:p-7">
                    <div className="relative grid gap-6 lg:grid-cols-[1fr_340px] lg:items-center">
                        <div className="max-w-2xl">
                            <p className="text-[10px] font-semibold tracking-[0.18em] text-rust uppercase">Current sprint pulse</p>
                            <h2 className="mt-4 font-serif text-4xl leading-none font-normal tracking-[-0.04em] md:text-5xl">
                                {bugStatusStats.in_progress ?? 0} isu sedang bergerak menuju selesai.
                            </h2>
                            <p className="mt-4 max-w-xl text-sm leading-6 text-paper/50">
                                Fokus berikutnya ada pada {bugStatusStats.open ?? 0} tiket yang masih menunggu tinjauan. Buka board untuk mengatur
                                prioritas tim.
                            </p>
                        </div>
                        <div className="border border-paper/10 bg-paper/6 p-5 backdrop-blur">
                            <div className="flex items-end justify-between">
                                <div>
                                    <p className="text-xs font-bold text-paper/40">Completion rate</p>
                                    <p className="mt-1 font-serif text-5xl font-normal text-rust">{completionRate}%</p>
                                </div>
                                <CheckCircle2 className="text-rust" size={28} />
                            </div>
                            <div className="mt-5 h-1 overflow-hidden bg-paper/10">
                                <div className="h-full bg-rust" style={{ width: `${completionRate}%` }} />
                            </div>
                            <p className="mt-3 text-xs text-paper/35">
                                {bugStatusStats.resolved ?? 0} dari {total} tiket telah diselesaikan
                            </p>
                        </div>
                    </div>
                </section>

                <section id="dev-stat-cards" className="mb-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                    <Metric
                        icon={<CircleDot size={19} />}
                        label="Perlu ditinjau"
                        value={bugStatusStats.open ?? 0}
                        note="Tiket belum dimulai"
                        accent="bg-skywash text-ink"
                    />
                    <Metric
                        icon={<Wrench size={19} />}
                        label="Dalam proses"
                        value={bugStatusStats.in_progress ?? 0}
                        note="Sedang dikerjakan tim"
                        accent="bg-cream text-rust"
                    />
                    <Metric
                        icon={<CheckCircle2 size={19} />}
                        label="Terselesaikan"
                        value={bugStatusStats.resolved ?? 0}
                        note={`${completionRate}% dari seluruh tiket`}
                        accent="bg-rust/10 text-rust"
                    />
                    <Metric
                        icon={<Clock3 size={19} />}
                        label="Rata-rata lead time"
                        value={`${avgLeadHours}j`}
                        note="Waktu hingga resolved"
                        accent="bg-skywash text-ink"
                    />
                </section>

                <div className="grid gap-5 xl:grid-cols-[1.15fr_0.85fr]">
                    <section id="dev-bug-chart" className="surface-card p-5 sm:p-6">
                        <div className="section-header mb-5">
                            <div>
                                <p className="section-kicker">Delivery rhythm</p>
                                <h3 className="section-heading text-xl">Penyelesaian mingguan</h3>
                            </div>
                            <span className="border border-ink/10 bg-cream/50 px-3 py-1.5 text-xs font-semibold text-ink/55">8 minggu</span>
                        </div>
                        <div className="h-[290px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={weeklyData} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                                    <CartesianGrid strokeDasharray="4 4" vertical={false} stroke={palette.line} />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: palette.muted }} dy={10} />
                                    <YAxis axisLine={false} tickLine={false} allowDecimals={false} tick={{ fontSize: 11, fill: palette.muted }} />
                                    <Tooltip
                                        cursor={{ fill: palette.cream }}
                                        contentStyle={{ borderRadius: 0, border: `1px solid ${palette.line}`, boxShadow: 'none' }}
                                        formatter={(value: number) => [`${value} bug`, 'Selesai']}
                                    />
                                    <Bar dataKey="selesai" fill={palette.ink} maxBarSize={34} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </section>

                    <section className="surface-card p-5 sm:p-6">
                        <div className="section-header mb-5">
                            <div>
                                <p className="section-kicker">Queue health</p>
                                <h3 className="section-heading text-xl">Distribusi pekerjaan</h3>
                            </div>
                        </div>
                        <div className="space-y-7">
                            {statusRows.map((row) => {
                                const percent = total ? Math.round((row.value / total) * 100) : 0;
                                return (
                                    <div key={row.label}>
                                        <div className="mb-2 flex justify-between">
                                            <span className="text-sm font-bold text-ink">{row.label}</span>
                                            <span className="font-serif text-base">
                                                {row.value} <span className="text-xs text-ink/35">({percent}%)</span>
                                            </span>
                                        </div>
                                        <div className="h-1.5 overflow-hidden bg-ink/10">
                                            <div className="h-full" style={{ width: `${percent}%`, backgroundColor: row.color }} />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                        <Link href={route('developer.bugs.index')} className="secondary-action mt-8 flex w-full">
                            Kelola semua tiket <ArrowRight size={16} />
                        </Link>
                    </section>
                </div>

                <section id="dev-activity-list" className="surface-card mt-5 overflow-hidden">
                    <div className="section-header items-end p-5 sm:flex-row sm:p-6">
                        <div>
                            <p className="section-kicker">Incoming queue</p>
                            <h3 className="section-heading text-xl">Tiket terbaru</h3>
                        </div>
                        <Link href={route('developer.bugs.index')} className="text-sm font-semibold text-rust">
                            Lihat semua
                        </Link>
                    </div>
                    {recentBugs.length === 0 ? (
                        <EmptyState icon={Bug} title="Antrean masih kosong" description="Tiket baru akan muncul di sini." variant="section" />
                    ) : (
                        <div className="divide-y divide-ink/5">
                            {recentBugs.map((bug) => {
                                return (
                                    <Link
                                        key={bug.id}
                                        href={route('developer.bugs.index')}
                                        className="group grid gap-4 p-5 transition hover:bg-cream/25 sm:grid-cols-[minmax(0,1fr)_150px_120px_auto] sm:items-center"
                                    >
                                        <div className="min-w-0">
                                            <p className="truncate font-serif text-base font-medium group-hover:text-rust">{bug.title}</p>
                                            <p className="mt-1 truncate text-xs text-ink/35">
                                                {bug.project} · dilaporkan {bug.reporter}
                                            </p>
                                        </div>
                                        <PriorityBadge priority={(bug.priority || 'low') as 'low' | 'medium' | 'high' | 'critical'} variant="text" />
                                        <StatusBadge status={bug.status as 'open' | 'in_progress' | 'resolved' | 'closed'} />
                                        <ArrowRight
                                            size={17}
                                            className="hidden text-ink/35 transition group-hover:translate-x-1 group-hover:text-ink sm:block"
                                        />
                                    </Link>
                                );
                            })}
                        </div>
                    )}
                </section>
            </div>
        </AppLayout>
    );
}
