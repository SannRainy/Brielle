import EmptyState from '@/components/EmptyState';
import { StatusBadge } from '@/components/IssueBadge';
import type { Bug } from '@/types/bug';
import { Dialog, DialogPanel, DialogTitle } from '@headlessui/react';
import { Bug as BugIcon, CalendarDays, FileText, FolderKanban, User, X } from 'lucide-react';

type Props = {
    project: { id: number; name: string; description: string | null; client?: { id: number; name: string }; bugs?: Bug[] };
    onClose: () => void;
};
export default function ProjectDetail({ project, onClose }: Props) {
    const bugs = project.bugs ?? [];
    const active = bugs.filter((bug) => ['open', 'in_progress'].includes(bug.status)).length;
    return (
        <Dialog open onClose={onClose} className="relative z-50">
            <div className="fixed inset-0 bg-ink/65" />
            <div className="fixed inset-0 overflow-y-auto p-3 sm:p-6">
                <div className="flex min-h-full items-center justify-center">
                    <DialogPanel className="w-full max-w-5xl overflow-hidden border border-ink/15 bg-paper text-ink">
                        <header className="border-b border-ink/15 bg-cream p-5 sm:p-6">
                            <div className="flex items-start justify-between gap-4">
                                <div className="flex min-w-0 items-center gap-4">
                                    <span className="grid h-12 w-12 shrink-0 place-items-center bg-paper text-ink">
                                        <FolderKanban size={22} />
                                    </span>
                                    <div className="min-w-0">
                                        <p className="section-kicker">Project detail</p>
                                        <DialogTitle className="section-heading truncate">{project.name}</DialogTitle>
                                    </div>
                                </div>
                                <button
                                    onClick={onClose}
                                    className="grid h-9 w-9 shrink-0 place-items-center border border-ink/15 text-ink/55 hover:border-ink hover:text-ink"
                                >
                                    <X size={18} />
                                </button>
                            </div>
                            <div className="mt-6 flex flex-wrap gap-2">
                                <span className="border border-ink/15 bg-paper px-3 py-1.5 text-xs font-medium">
                                    <User size={13} className="mr-1 inline" />
                                    {project.client?.name ?? 'Client'}
                                </span>
                                <span className="border border-ink/15 bg-paper px-3 py-1.5 text-xs font-medium">{bugs.length} laporan</span>
                                <span className="bg-rust px-3 py-1.5 text-[10px] font-semibold tracking-wider text-paper uppercase">
                                    {active} aktif
                                </span>
                            </div>
                        </header>
                        <div className="grid max-h-[70vh] gap-4 overflow-y-auto p-4 sm:p-6 lg:grid-cols-[0.65fr_1.35fr]">
                            <section className="border border-ink/10 bg-cream/30 p-5">
                                <p className="section-kicker">General information</p>
                                <p className="mt-4 text-sm leading-7 text-ink/55">
                                    {project.description || 'Belum ada deskripsi untuk project ini.'}
                                </p>
                            </section>
                            <section className="border border-ink/10 bg-cream/30 p-5">
                                <div className="mb-5 flex items-center justify-between">
                                    <div>
                                        <p className="section-kicker">Activity timeline</p>
                                        <h3 className="section-heading text-xl">Laporan bug</h3>
                                    </div>
                                    <BugIcon size={20} className="text-ink/35" />
                                </div>
                                {!bugs.length ? (
                                    <EmptyState
                                        icon={FileText}
                                        title="Belum ada aktivitas bug"
                                        description="Laporan project akan tampil di bagian ini."
                                        variant="section"
                                    />
                                ) : (
                                    <div className="space-y-3">
                                        {bugs.map((bug) => {
                                            return (
                                                <article key={bug.id} className="border border-ink/10 bg-paper px-5 py-4">
                                                    <div className="flex flex-wrap items-start justify-between gap-2">
                                                        <h4 className="min-w-0 flex-1 text-sm font-semibold">{bug.title}</h4>
                                                        <StatusBadge status={bug.status as 'open' | 'in_progress' | 'resolved' | 'closed'} compact />
                                                    </div>
                                                    <p className="mt-3 flex items-center gap-1.5 text-xs text-ink/35">
                                                        <CalendarDays size={13} />
                                                        {new Date(bug.created_at).toLocaleDateString('id-ID', {
                                                            day: 'numeric',
                                                            month: 'short',
                                                            year: 'numeric',
                                                        })}
                                                    </p>
                                                </article>
                                            );
                                        })}
                                    </div>
                                )}
                            </section>
                        </div>
                    </DialogPanel>
                </div>
            </div>
        </Dialog>
    );
}
