import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

type Props = { trendData: { name: string; count: number }[] };

const chartColor = {
    success: 'var(--color-success)',
    line: 'var(--color-line)',
    muted: 'var(--color-muted)',
    paper: 'var(--color-paper)',
    panel: 'var(--color-panel)',
    ink: 'var(--color-ink)',
};

export default function DashboardCharts({ trendData }: Props) {
    const total = trendData.reduce((sum, item) => sum + item.count, 0);
    const hasData = trendData.some((item) => item.count > 0);
    return (
        <section className="surface-card p-5 sm:p-6">
            <div className="section-header mb-5">
                <div>
                    <p className="section-kicker">Report flow</p>
                    <h3 className="section-heading text-xl">Tren laporan 7 hari</h3>
                </div>
                <span className="bg-rust px-3 py-1 text-[10px] font-semibold tracking-wider text-white uppercase">{total} baru</span>
            </div>
            {hasData ? (
                <div className="h-[250px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={trendData} margin={{ top: 8, right: 8, left: -28, bottom: 0 }}>
                            <defs>
                                <linearGradient id="clientTrend" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor={chartColor.success} stopOpacity={0.25} />
                                    <stop offset="100%" stopColor={chartColor.success} stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="4 4" vertical={false} stroke={chartColor.line} />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: chartColor.muted }} dy={10} />
                            <YAxis axisLine={false} tickLine={false} allowDecimals={false} tick={{ fontSize: 10, fill: chartColor.muted }} />
                            <Tooltip
                                contentStyle={{
                                    borderRadius: 0,
                                    border: `1px solid ${chartColor.line}`,
                                    boxShadow: 'none',
                                    backgroundColor: chartColor.panel,
                                    color: chartColor.ink,
                                }}
                                labelStyle={{ color: chartColor.ink }}
                                formatter={(value: number) => [`${value} laporan`, 'Bug']}
                            />
                            <Area
                                type="monotone"
                                dataKey="count"
                                stroke={chartColor.success}
                                strokeWidth={3}
                                fill="url(#clientTrend)"
                                dot={{ r: 3, fill: chartColor.paper, strokeWidth: 2, stroke: chartColor.success }}
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            ) : (
                <div className="grid h-[250px] place-items-center border border-dashed border-ink/15 bg-cream/30 text-center">
                    <div>
                        <p className="font-serif text-xl text-ink/55">Tidak ada laporan baru</p>
                        <p className="mt-1 text-xs text-ink/35">Produk tenang selama tujuh hari terakhir.</p>
                    </div>
                </div>
            )}
        </section>
    );
}
