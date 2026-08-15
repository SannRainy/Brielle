import { ArrowUpRight, Bug, FolderKanban, Pencil, Trash2, User } from 'lucide-react';

type Project = {
    id: number;
    name: string;
    description: string | null;
    client_id: number;
    client?: { id: number; name: string };
    bugs_count?: number;
};
interface Props {
    projects: Project[];
    context: 'client' | 'admin';
    onEdit?: (project: Project) => void;
    onDelete?: (project: Project) => void;
    onDetail: (project: Project) => void;
}

export default function ProjectCardGrid({ projects, context, onEdit, onDelete, onDetail }: Props) {
    if (!projects.length)
        return (
            <div className="surface-card grid min-h-72 place-items-center border-dashed p-8 text-center">
                <div>
                    <span className="mx-auto grid h-12 w-12 place-items-center border border-ink/10 bg-cream text-rust">
                        <FolderKanban />
                    </span>
                    <h3 className="mt-4 font-serif text-xl font-normal">Belum ada project</h3>
                    <p className="mt-1 text-sm text-ink/35">Project baru akan muncul di workspace ini.</p>
                </div>
            </div>
        );
    return (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {projects.map((project, index) => (
                <article key={project.id} className="surface-card group relative overflow-hidden p-5 transition-colors hover:bg-cream/35">
                    <button type="button" onClick={() => onDetail(project)} className="w-full cursor-pointer text-left">
                        <div className="flex items-start justify-between">
                            <span className="grid h-11 w-11 place-items-center bg-ink text-paper">
                                <FolderKanban size={20} />
                            </span>
                            <span className="font-serif text-4xl font-normal tracking-[-0.04em] text-ink/10">
                                {String(index + 1).padStart(2, '0')}
                            </span>
                        </div>
                        <h3 className="mt-7 truncate font-serif text-2xl font-normal tracking-tight group-hover:text-rust">{project.name}</h3>
                        <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-ink/35">
                            {project.description || 'Belum ada deskripsi project.'}
                        </p>
                        <div className="mt-6 flex items-center justify-between border-t border-ink/6 pt-4">
                            <span className="flex items-center gap-2 text-xs font-medium text-ink/55">
                                <User size={14} />
                                {context === 'client' ? 'Project saya' : (project.client?.name ?? '-')}
                            </span>
                            <span className="flex items-center gap-1 text-xs font-medium text-ink/55">
                                <Bug size={14} />
                                {project.bugs_count ?? 0}
                            </span>
                        </div>
                    </button>
                    <div className="mt-4 flex items-center justify-between">
                        <button
                            onClick={() => onDetail(project)}
                            className="inline-flex cursor-pointer items-center gap-1 text-[10px] font-semibold tracking-wider text-rust uppercase"
                        >
                            Lihat detail <ArrowUpRight size={14} />
                        </button>
                        {context === 'admin' && (
                            <div className="flex gap-1">
                                <button
                                    onClick={() => onEdit?.(project)}
                                    className="grid h-9 w-9 cursor-pointer place-items-center bg-paper hover:bg-rust hover:text-paper"
                                    aria-label={`Edit ${project.name}`}
                                >
                                    <Pencil size={15} />
                                </button>
                                <button
                                    onClick={() => onDelete?.(project)}
                                    className="grid h-9 w-9 cursor-pointer place-items-center border border-danger/20 bg-danger-soft text-danger hover:bg-danger/15"
                                    aria-label={`Hapus ${project.name}`}
                                >
                                    <Trash2 size={15} />
                                </button>
                            </div>
                        )}
                    </div>
                </article>
            ))}
        </div>
    );
}
