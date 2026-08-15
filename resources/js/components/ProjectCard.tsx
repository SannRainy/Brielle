type Status = 'Selesai' | 'Dikerjakan' | 'Ditinjau';
type Props = { projectTitle: string; taskTitle: string; clientName: string; status?: Status };
const styles = {
    Selesai: 'border-success/20 bg-success-soft text-success',
    Dikerjakan: 'border-info/20 bg-skywash text-info',
    Ditinjau: 'border-warning/20 bg-warning-soft text-warning',
};
export default function ProjectCard({ projectTitle, taskTitle, clientName, status = 'Ditinjau' }: Props) {
    const initials = clientName
        .split(' ')
        .map((part) => part[0]?.toUpperCase())
        .slice(0, 2)
        .join('');
    return (
        <article className="surface-card p-5 transition-colors hover:bg-cream/35">
            <header className="flex items-start justify-between gap-3">
                <p className="section-kicker truncate">{projectTitle}</p>
                <span className={`shrink-0 border px-2.5 py-1 text-[10px] font-semibold tracking-wide uppercase ${styles[status]}`}>{status}</span>
            </header>
            <h3 className="mt-5 font-serif text-xl leading-6 font-normal text-ink">{taskTitle}</h3>
            <footer className="mt-5 flex items-center gap-3 border-t border-ink/6 pt-4">
                <span className="grid h-9 w-9 place-items-center bg-ink font-serif text-base text-paper">{initials || 'U'}</span>
                <p className="truncate text-xs font-medium text-ink/55">{clientName}</p>
            </footer>
        </article>
    );
}
