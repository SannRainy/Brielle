import { palette } from '@/lib/palette';
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

type Item = { name: string; value: number };
type Props = {
    statusData: Item[];
    priorityData: Item[];
    trendData: { name: string; count: number }[];
    STATUS_COLORS: string[];
    PRIORITY_COLORS: string[];
};

function Breakdown({ title, eyebrow, data, colors, tour }: { title: string; eyebrow: string; data: Item[]; colors: string[]; tour: string }) {
    const total = data.reduce((sum, item) => sum + item.value, 0);
    return (
        <section data-tour={tour} className="surface-card p-5 sm:p-6">
            <div className="section-header mb-5">
                <div>
                    <p className="section-kicker">{eyebrow}</p>
                    <h3 className="section-heading text-xl">{title}</h3>
                </div>
                <span className="text-xs font-medium text-ink/45">{total} total</span>
            </div>
            {total ? (
                <div className="space-y-4">
                    {data.map((item, index) => {
                        const percent = Math.round((item.value / total) * 100);
                        return (
                            <div key={item.name}>
                                <div className="mb-2 flex items-center justify-between gap-3">
                                    <span className="flex min-w-0 items-center gap-2 text-xs font-medium text-ink/65">
                                        <i className="h-2 w-2 shrink-0 rounded-full" style={{ background: colors[index] }} />
                                        {item.name}
                                    </span>
                                    <span className="text-xs font-semibold">
                                        {item.value} <small className="font-medium text-ink/40">{percent}%</small>
                                    </span>
                                </div>
                                <div className="h-1.5 overflow-hidden rounded-full bg-cream">
                                    <div className="h-full rounded-full" style={{ width: `${percent}%`, background: colors[index] }} />
                                </div>
                            </div>
                        );
                    })}
                </div>
            ) : (
                <div className="grid min-h-36 place-items-center border border-dashed border-ink/15 bg-cream/30 font-serif text-lg text-ink/40">
                    Belum ada data
                </div>
            )}
        </section>
    );
}

export default function DashboardCharts({ statusData, priorityData, trendData, STATUS_COLORS, PRIORITY_COLORS }: Props) {
    const hasTrend = trendData.some((item) => item.count > 0);
    return (
        <div className="grid gap-4 xl:grid-cols-[1.25fr_0.75fr]">
            <section className="surface-card p-5 sm:p-6">
                <div className="section-header mb-5">
                    <div>
                        <p className="section-kicker">Last 7 days</p>
                        <h3 className="section-heading text-xl">Tren laporan masuk</h3>
                    </div>
                    <span className="border border-ink/10 bg-cream px-3 py-1 text-xs font-medium text-ink/55">
                        {trendData.reduce((sum, item) => sum + item.count, 0)} laporan
                    </span>
                </div>
                {hasTrend ? (
                    <div className="h-[260px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={trendData} margin={{ top: 10, right: 8, left: -28, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="4 4" vertical={false} stroke={palette.line} />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: palette.muted }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} allowDecimals={false} tick={{ fontSize: 10, fill: palette.muted }} />
                                <Tooltip
                                    contentStyle={{
                                        borderRadius: 0,
                                        border: `1px solid ${palette.line}`,
                                        boxShadow: 'none',
                                        background: palette.paper,
                                    }}
                                    formatter={(value: number) => [`${value} laporan`, 'Bug']}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="count"
                                    stroke={palette.rust}
                                    strokeWidth={3}
                                    dot={{ r: 3, fill: palette.paper, strokeWidth: 2, stroke: palette.rust }}
                                    activeDot={{ r: 5 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                ) : (
                    <div className="grid h-[260px] place-items-center border border-dashed border-ink/15 bg-cream/30 text-center">
                        <div>
                            <p className="font-serif text-xl text-ink/55">Belum ada laporan minggu ini</p>
                            <p className="mt-1 text-xs text-ink/35">Grafik akan terisi saat laporan baru masuk.</p>
                        </div>
                    </div>
                )}
            </section>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
                <Breakdown title="Status laporan" eyebrow="Workflow" data={statusData} colors={STATUS_COLORS} tour="chart-status" />
                <Breakdown title="Tingkat prioritas" eyebrow="Severity" data={priorityData} colors={PRIORITY_COLORS} tour="chart-priority" />
            </div>
        </div>
    );
}
