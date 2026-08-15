import { ReactNode } from 'react';

type PageHeaderProps = {
    eyebrow: string;
    title: string;
    description?: string;
    actions?: ReactNode;
};

export default function PageHeader({ eyebrow, title, description, actions }: PageHeaderProps) {
    return (
        <header className="mb-9 flex flex-col gap-6 border-b border-ink/15 pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0">
                <p className="eyebrow">{eyebrow}</p>
                <h1 className="serif-title mt-3 text-5xl text-ink md:text-6xl">{title}</h1>
                {description && <p className="mt-3 max-w-2xl font-serif text-lg leading-7 text-ink/55">{description}</p>}
            </div>
            {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
        </header>
    );
}
