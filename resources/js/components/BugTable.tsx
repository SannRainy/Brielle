import { Pencil, Trash2 } from 'lucide-react';

type Project = {
    id: number;
    name: string;
    description: string | null;
    client_id: number;
    client?: { id: number; name: string };
};

interface Props {
    projects: Project[];
    onEdit: (project: Project) => void;
    onDelete: (project: Project) => void;
    onDetail: (project: Project) => void;
}

export default function ProjectTable({ projects, onEdit, onDelete, onDetail }: Props) {
    return (
        <div className="overflow-x-auto border border-ink/10 bg-paper">
            <table className="data-table table-auto">
                <thead>
                    <tr>
                        <th>No</th>
                        <th>Nama Project</th>
                        <th>Client</th>
                        <th>Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    {projects.length > 0 ? (
                        projects.map((project, index) => (
                            <tr key={project.id} className="cursor-pointer text-ink/65 hover:bg-cream/35" onClick={() => onDetail(project)}>
                                <td className="font-serif text-lg text-ink/35">{String(index + 1).padStart(2, '0')}</td>
                                <td className="font-medium text-ink">{project.name}</td>
                                <td>{project.client?.name ?? 'N/A'}</td>
                                <td className="space-x-2">
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            onEdit(project);
                                        }}
                                        className="inline-grid h-8 w-8 place-items-center border border-ink/15 text-ink/55 hover:border-rust hover:text-rust"
                                        aria-label={`Edit ${project.name}`}
                                    >
                                        <Pencil size={15} />
                                    </button>
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            onDelete(project);
                                        }}
                                        className="inline-grid h-8 w-8 place-items-center border border-danger/20 text-danger hover:bg-danger-soft"
                                        aria-label={`Hapus ${project.name}`}
                                    >
                                        <Trash2 size={15} />
                                    </button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan={4} className="p-10 text-center font-serif text-lg text-ink/45">
                                Belum ada project.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}
