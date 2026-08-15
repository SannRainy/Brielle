import AppearanceToggle from '@/components/appearance-toggle';
import { Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { ReactNode } from 'react';

type AuthShellProps = {
    eyebrow: string;
    title: string;
    description: string;
    children: ReactNode;
    asideTitle?: string;
    asideText?: string;
    backHref?: string;
};

export default function AuthShell({
    eyebrow,
    title,
    description,
    children,
    asideTitle = 'Kembali fokus pada hal yang penting.',
    asideText = 'Brielle menjaga laporan, progres, dan komunikasi tim tetap berada dalam satu alur kerja.',
    backHref,
}: AuthShellProps) {
    return (
        <main className="min-h-screen bg-paper text-ink">
            <div className="grid min-h-screen w-full overflow-hidden bg-paper lg:grid-cols-[1.08fr_0.92fr]">
                <aside className="relative hidden min-h-screen overflow-hidden bg-skywash p-12 lg:flex lg:flex-col lg:justify-between">
                    <div className="absolute -right-32 -bottom-36 h-96 w-96 rounded-full border border-ink/10" />
                    <div className="absolute -right-16 -bottom-20 h-64 w-64 rounded-full border border-ink/10" />
                    <Link href={route('login')} className="relative text-lg font-semibold tracking-[0.18em]">
                        BRIELLE<span className="text-rust">.</span>
                    </Link>
                    <div className="relative">
                        <p className="eyebrow">Quality workspace</p>
                        <h2 className="serif-title mt-5 max-w-md text-5xl xl:text-6xl">{asideTitle}</h2>
                        <p className="mt-6 max-w-sm font-serif text-lg leading-7 text-ink/55">{asideText}</p>
                    </div>
                    <div className="relative flex gap-5 border-t border-ink/15 pt-5 text-[9px] tracking-[0.12em] text-ink/45 uppercase">
                        <span>Track issues</span>
                        <span>Ship clearly</span>
                    </div>
                </aside>
                <section className="relative flex min-h-screen items-center justify-center px-6 py-20 sm:px-12 lg:px-16 xl:px-24">
                    <div className="absolute top-5 right-5 z-10 sm:top-7 sm:right-7">
                        <AppearanceToggle />
                    </div>
                    <div className="w-full max-w-xl">
                        <div className="mb-10 flex items-center justify-between pr-14 lg:hidden">
                            <Link href={route('login')} className="text-lg font-semibold tracking-[0.18em]">
                                BRIELLE<span className="text-rust">.</span>
                            </Link>
                        </div>
                        {backHref && (
                            <Link
                                href={backHref}
                                className="mb-7 inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.12em] text-ink/50 uppercase hover:text-rust"
                            >
                                <ArrowLeft size={15} /> Kembali
                            </Link>
                        )}
                        <div className="mb-8">
                            <p className="eyebrow">{eyebrow}</p>
                            <h1 className="serif-title mt-3 text-5xl sm:text-6xl">{title}</h1>
                            <p className="mt-4 max-w-md font-serif text-lg leading-7 text-ink/55">{description}</p>
                        </div>
                        {children}
                    </div>
                </section>
            </div>
        </main>
    );
}
