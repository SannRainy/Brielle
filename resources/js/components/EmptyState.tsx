import { LucideIcon } from 'lucide-react';
import { ReactNode } from 'react';

type Props = { icon: LucideIcon; title: string; description?: string; action?: ReactNode; variant?: 'page' | 'section' | 'compact' | 'chart' };
const heights = { page: 'min-h-72', section: 'min-h-56', compact: 'min-h-32', chart: 'h-[250px]' };

export default function EmptyState({ icon: Icon, title, description, action, variant = 'section' }: Props) {
    return (
        <div className={`grid place-items-center border border-dashed border-ink/15 bg-cream/35 p-6 text-center ${heights[variant]}`}>
            <div>
                <span className="mx-auto grid h-12 w-12 place-items-center border border-ink/10 bg-paper text-rust">
                    <Icon size={24} />
                </span>
                <h3 className="mt-4 font-serif text-xl font-normal text-ink">{title}</h3>
                {description && <p className="mx-auto mt-1 max-w-sm text-xs leading-5 text-ink/45">{description}</p>}
                {action && <div className="mt-4">{action}</div>}
            </div>
        </div>
    );
}
