import EmptyState from '@/components/EmptyState';
import { PriorityBadge, priorityMeta, StatusDot } from '@/components/IssueBadge';
import PageHeader from '@/components/PageHeader';
import AppLayout from '@/layouts/app-layout';
import { useTour } from '@/tour/TourProvider';
import { Head, usePage } from '@inertiajs/react';
import axios from 'axios';
import { Filter, GripVertical, Inbox, PlayCircle, RefreshCcw, Search } from 'lucide-react';
import { useMemo, useState } from 'react';

type Status = 'open' | 'in_progress' | 'resolved';
type Bug = {
    id: number | string;
    title: string;
    status: Status | 'closed';
    priority: 'low' | 'medium' | 'high' | 'critical';
    project?: { id: number; name: string };
};
const columns: { key: Status; title: string }[] = [
    { key: 'open', title: 'Open' },
    { key: 'in_progress', title: 'In progress' },
    { key: 'resolved', title: 'Resolved' },
];

export default function DevBoard() {
    const { bugs: initial } = usePage<{ bugs: Bug[] }>().props;
    const [items, setItems] = useState(initial);
    const [dragging, setDragging] = useState<string | null>(null);
    const [over, setOver] = useState<Status | null>(null);
    const [q, setQ] = useState('');
    const [priority, setPriority] = useState<'' | Bug['priority']>('');
    const { start } = useTour();
    const filtered = useMemo(
        () =>
            items.filter(
                (bug) =>
                    bug.status !== 'closed' &&
                    (!priority || bug.priority === priority) &&
                    (!q.trim() ||
                        bug.title.toLowerCase().includes(q.toLowerCase()) ||
                        (bug.project?.name ?? '').toLowerCase().includes(q.toLowerCase())),
            ),
        [items, q, priority],
    );
    const lanes = useMemo(() => {
        const map: Record<Status, Bug[]> = { open: [], in_progress: [], resolved: [] };
        filtered.forEach((bug) => {
            if (bug.status in map) map[bug.status as Status].push(bug);
        });
        return map;
    }, [filtered]);
    const move = async (id: string | number, status: Status) => {
        const previous = items.find((bug) => String(bug.id) === String(id));
        if (!previous || previous.status === status) return;
        setItems((list) => list.map((bug) => (String(bug.id) === String(id) ? { ...bug, status } : bug)));
        try {
            await axios.post(`/developer/bugs/${id}/move`, { status });
        } catch {
            setItems((list) => list.map((bug) => (String(bug.id) === String(id) ? previous : bug)));
            alert('Gagal memindahkan bug.');
        }
    };
    const drop = (event: React.DragEvent, status: Status) => {
        event.preventDefault();
        const id = event.dataTransfer.getData('text/plain');
        setOver(null);
        if (id) void move(id, status);
    };
    const tour = () =>
        start(
            [
                { element: '#board-toolbar', popover: { title: 'Filter board', description: 'Cari tiket dan fokus berdasarkan prioritas.' } },
                {
                    element: '#board-columns',
                    popover: { title: 'Workflow', description: 'Drag kartu di desktop atau gunakan pilihan status di mobile.' },
                },
            ],
            { cursor: false },
        );
    return (
        <AppLayout>
            <Head title="Board" />
            <div className="app-page">
                <PageHeader
                    eyebrow="Visual workflow"
                    title="Kanban board"
                    description="Atur alur kerja tim dari antrean hingga selesai."
                    actions={
                        <button onClick={tour} className="secondary-action">
                            <PlayCircle size={17} />
                            Panduan
                        </button>
                    }
                />
                <section id="board-toolbar" className="toolbar mb-5 lg:justify-between">
                    <div className="grid w-full gap-3 sm:grid-cols-[minmax(0,1fr)_220px_auto] lg:max-w-3xl">
                        <label className="relative">
                            <Search className="absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-ink/35" />
                            <input
                                value={q}
                                onChange={(e) => setQ(e.target.value)}
                                placeholder="Cari judul atau project..."
                                className="field-control pl-11"
                            />
                        </label>
                        <label className="relative">
                            <Filter className="absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-ink/35" />
                            <select
                                value={priority}
                                onChange={(e) => setPriority(e.target.value as typeof priority)}
                                className="field-control appearance-none pl-11"
                            >
                                <option value="">Semua prioritas</option>
                                {Object.entries(priorityMeta).map(([item, meta]) => (
                                    <option key={item} value={item}>
                                        {meta.label}
                                    </option>
                                ))}
                            </select>
                        </label>
                        {(q || priority) && (
                            <button
                                onClick={() => {
                                    setQ('');
                                    setPriority('');
                                }}
                                className="secondary-action w-full sm:w-auto"
                            >
                                <RefreshCcw size={15} />
                                Reset
                            </button>
                        )}
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {columns.map((column) => (
                            <span key={column.key} className="border border-ink/10 bg-cream/50 px-3 py-1.5 text-xs font-semibold">
                                {column.title} {lanes[column.key].length}
                            </span>
                        ))}
                    </div>
                </section>
                <div id="board-columns" className="grid gap-4 lg:grid-cols-3">
                    {columns.map((column) => (
                        <section
                            key={column.key}
                            onDragOver={(e) => {
                                e.preventDefault();
                                setOver(column.key);
                            }}
                            onDragLeave={() => setOver(null)}
                            onDrop={(e) => drop(e, column.key)}
                            className={`flex min-h-96 flex-col border p-3 transition lg:h-[calc(100vh-270px)] ${over === column.key ? 'border-rust bg-rust/5' : 'border-ink/15 bg-cream/30'}`}
                        >
                            <header className="flex items-center justify-between p-2 pb-4">
                                <div className="flex items-center gap-2">
                                    <StatusDot status={column.key} />
                                    <h2 className="font-serif text-lg font-medium">{column.title}</h2>
                                </div>
                                <span className="grid h-7 min-w-7 place-items-center bg-cream font-serif text-sm">{lanes[column.key].length}</span>
                            </header>
                            <div className="flex-1 space-y-3 overflow-y-auto">
                                {lanes[column.key].map((bug, index) => (
                                    <article
                                        id={index === 0 && column.key === 'open' ? 'board-card-sample' : undefined}
                                        key={bug.id}
                                        draggable
                                        onDragStart={(e) => {
                                            e.dataTransfer.setData('text/plain', String(bug.id));
                                            setDragging(String(bug.id));
                                        }}
                                        onDragEnd={() => {
                                            setDragging(null);
                                            setOver(null);
                                        }}
                                        className={`border border-ink/10 bg-paper p-4 transition hover:border-ink/25 ${dragging === String(bug.id) ? 'opacity-50' : ''}`}
                                    >
                                        <div className="flex items-start gap-2">
                                            <GripVertical size={17} className="mt-0.5 hidden shrink-0 cursor-grab text-ink/35 lg:block" />
                                            <div className="min-w-0 flex-1">
                                                <h3 className="font-serif text-base leading-5 font-medium">{bug.title}</h3>
                                                <p className="mt-2 truncate text-xs text-ink/35">{bug.project?.name ?? 'Tanpa project'}</p>
                                            </div>
                                        </div>
                                        <div className="mt-4 flex items-center justify-between gap-2">
                                            <PriorityBadge priority={bug.priority} />
                                            <select
                                                value={bug.status}
                                                onChange={(e) => void move(bug.id, e.target.value as Status)}
                                                className="max-w-32 border border-ink/15 bg-panel px-2 py-1 text-[10px] font-semibold outline-none lg:hidden"
                                            >
                                                {columns.map((option) => (
                                                    <option key={option.key} value={option.key}>
                                                        {option.title}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    </article>
                                ))}
                                {!lanes[column.key].length && (
                                    <div className="overflow-hidden border border-dashed border-ink/15">
                                        <EmptyState icon={Inbox} title="Tidak ada tiket" variant="compact" />
                                    </div>
                                )}
                            </div>
                        </section>
                    ))}
                </div>
            </div>
        </AppLayout>
    );
}
