import AppearanceToggle from '@/components/appearance-toggle';
import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowDownRight, ArrowRight, Asterisk, Bug, CircleDot, Clock3, CornerDownRight, Paperclip, UserRound } from 'lucide-react';

type LandingPageProps = {
    demoMode?: boolean;
    auth: {
        user: {
            name: string;
            role: string;
        } | null;
    };
};

const chapters = [
    {
        number: '01',
        label: 'Capture',
        title: 'Give every issue a complete memory.',
        detail: 'Evidence, priority, ownership, and product context arrive together. No reconstruction required.',
        note: 'REPORT / ATTACH / ASSIGN',
    },
    {
        number: '02',
        label: 'Resolve',
        title: 'Turn the queue into a visible rhythm.',
        detail: 'Developers work from a shared board while every decision stays attached to the issue that prompted it.',
        note: 'TRIAGE / BUILD / VERIFY',
    },
    {
        number: '03',
        label: 'Release',
        title: 'Close the loop without chasing updates.',
        detail: 'Clients, developers, and admins see the same truth from discovery through release.',
        note: 'NOTIFY / REVIEW / SHIP',
    },
];

const roleRows = [
    { role: 'Admin', sees: 'Portfolio health', acts: 'Prioritizes & governs', signal: 'Control' },
    { role: 'Developer', sees: 'Work in motion', acts: 'Builds & resolves', signal: 'Momentum' },
    { role: 'Client', sees: 'Product progress', acts: 'Reports & reviews', signal: 'Clarity' },
];

export default function Landing() {
    const { auth, demoMode } = usePage<LandingPageProps>().props;
    const primaryHref = auth.user ? '/dashboard' : demoMode ? '/demo/client' : '/register';
    const primaryLabel = auth.user ? 'Enter workspace' : demoMode ? 'Try live demo' : 'Create workspace';

    return (
        <>
            <Head title="Brielle — Product quality, made legible" />
            <div className="min-h-screen overflow-hidden bg-paper text-ink">
                <header className="relative z-50 border-b border-ink/20 bg-paper">
                    <div className="grid min-h-16 grid-cols-[1fr_auto] items-stretch md:grid-cols-[220px_1fr_auto]">
                        <Link href="/" className="flex items-center border-r border-ink/20 px-5 text-sm font-bold tracking-[0.22em] md:px-8">
                            BRIELLE<span className="text-rust">.</span>
                        </Link>
                        <nav className="hidden items-center gap-9 px-8 font-mono text-[9px] tracking-[0.14em] text-ink/45 uppercase md:flex">
                            <a href="#method" className="hover:text-rust">
                                [01] Method
                            </a>
                            <a href="#roles" className="hover:text-rust">
                                [02] Roles
                            </a>
                            <span className="ml-auto hidden xl:inline">Quality operations / Jakarta</span>
                        </nav>
                        <div className="flex items-center gap-2 px-3 sm:px-5">
                            <AppearanceToggle language="en" />
                            <Link
                                href={auth.user ? '/dashboard' : '/login'}
                                className="hidden font-mono text-[9px] font-semibold tracking-[0.14em] uppercase hover:text-rust sm:block"
                            >
                                {auth.user ? 'Dashboard' : 'Sign in'}
                            </Link>
                        </div>
                    </div>
                </header>

                <main>
                    <section className="flex min-h-[calc(100svh-4rem)] flex-col border-b border-ink/20 pt-8 sm:pt-12">
                        <div className="border-b border-ink/20 px-4 py-5 sm:px-8 lg:px-12">
                            <p className="text-center font-serif text-[clamp(5rem,18vw,17rem)] leading-[0.68] tracking-[-0.075em] text-ink select-none">
                                BRIELLE<span className="text-rust">.</span>
                            </p>
                        </div>

                        <div className="grid min-h-[34rem] flex-1 lg:grid-cols-[minmax(300px,0.72fr)_minmax(0,1.28fr)]">
                            <div className="flex flex-col justify-between border-b border-ink/20 p-6 sm:p-9 lg:border-r lg:border-b-0 lg:p-12">
                                <div className="flex items-start justify-between">
                                    <p className="font-mono text-[9px] tracking-[0.16em] text-rust uppercase">Manifest / 2026</p>
                                    <ArrowDownRight size={20} strokeWidth={1.4} />
                                </div>
                                <div className="py-16 lg:py-10">
                                    <h1 className="max-w-xl font-serif text-5xl leading-[0.95] tracking-[-0.045em] sm:text-7xl">
                                        Product quality,
                                        <br />
                                        made <span className="text-rust italic">legible.</span>
                                    </h1>
                                    <p className="mt-7 max-w-md text-sm leading-6 text-ink/55">
                                        Brielle is the shared record for every issue, decision, and release. Built for teams that refuse to let
                                        product context disappear.
                                    </p>
                                </div>
                                <div className="space-y-4">
                                    <div className="flex flex-wrap items-center gap-3">
                                        {demoMode && !auth.user ? (
                                            <a
                                                href={primaryHref}
                                                className="group inline-flex h-12 items-center gap-4 bg-ink px-5 font-mono text-[9px] font-semibold tracking-[0.14em] text-paper uppercase transition hover:bg-rust hover:text-white"
                                            >
                                                {primaryLabel}
                                                <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                                            </a>
                                        ) : (
                                            <Link
                                                href={primaryHref}
                                                className="group inline-flex h-12 items-center gap-4 bg-ink px-5 font-mono text-[9px] font-semibold tracking-[0.14em] text-paper uppercase transition hover:bg-rust hover:text-white"
                                            >
                                                {primaryLabel}
                                                <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                                            </Link>
                                        )}
                                        {!auth.user && (
                                            <Link
                                                href="/login"
                                                className="inline-flex h-12 items-center border border-ink/25 px-5 font-mono text-[9px] font-semibold tracking-[0.14em] uppercase hover:border-rust hover:text-rust"
                                            >
                                                View your workspace
                                            </Link>
                                        )}
                                    </div>
                                    {demoMode && (
                                        <div className="flex flex-wrap items-center gap-2 pt-1">
                                            <span className="font-mono text-[9px] tracking-[0.14em] text-ink/50 uppercase">
                                                Quick demo (no login):
                                            </span>
                                            <a
                                                href="/demo/admin"
                                                className="border border-ink/20 px-2.5 py-1 font-mono text-[9px] font-semibold tracking-[0.12em] uppercase transition hover:border-rust hover:text-rust"
                                            >
                                                Admin
                                            </a>
                                            <a
                                                href="/demo/developer"
                                                className="border border-ink/20 px-2.5 py-1 font-mono text-[9px] font-semibold tracking-[0.12em] uppercase transition hover:border-rust hover:text-rust"
                                            >
                                                Developer
                                            </a>
                                            <a
                                                href="/demo/client"
                                                className="border border-ink/20 px-2.5 py-1 font-mono text-[9px] font-semibold tracking-[0.12em] uppercase transition hover:border-rust hover:text-rust"
                                            >
                                                Client
                                            </a>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="relative bg-canvas p-4 sm:p-8 lg:p-12">
                                <div className="absolute top-0 right-0 font-mono text-[8rem] leading-none text-ink/[0.035] sm:text-[12rem]">104</div>
                                <div className="relative mx-auto max-w-3xl border border-ink/25 bg-panel shadow-[12px_12px_0_var(--color-cream)]">
                                    <div className="flex items-center justify-between border-b border-ink/20 px-4 py-3 font-mono text-[9px] tracking-[0.12em] uppercase sm:px-6">
                                        <span>Issue dossier / PAY-104</span>
                                        <span className="flex items-center gap-2 text-rust">
                                            <CircleDot size={11} /> In progress
                                        </span>
                                    </div>
                                    <div className="grid sm:grid-cols-[1fr_180px]">
                                        <div className="border-b border-ink/20 p-5 sm:border-r sm:border-b-0 sm:p-7">
                                            <div className="flex items-center gap-2 font-mono text-[9px] tracking-[0.12em] text-ink/40 uppercase">
                                                <Bug size={13} /> Checkout / Payment
                                            </div>
                                            <h2 className="mt-8 max-w-lg font-serif text-4xl leading-none tracking-[-0.035em] sm:text-5xl">
                                                Voucher application causes checkout to fail.
                                            </h2>
                                            <p className="mt-6 max-w-lg text-xs leading-5 text-ink/50">
                                                The payment intent resets after a valid promotional code is applied. Reproduced on mobile and desktop
                                                checkout.
                                            </p>
                                            <div className="mt-10 border-t border-ink/15 pt-4">
                                                <div className="grid grid-cols-3 gap-3">
                                                    <div>
                                                        <p className="font-mono text-[8px] text-ink/35 uppercase">Priority</p>
                                                        <p className="mt-1 text-xs font-semibold text-rust">Critical</p>
                                                    </div>
                                                    <div>
                                                        <p className="font-mono text-[8px] text-ink/35 uppercase">Evidence</p>
                                                        <p className="mt-1 flex items-center gap-1 text-xs font-semibold">
                                                            <Paperclip size={11} /> 03 files
                                                        </p>
                                                    </div>
                                                    <div>
                                                        <p className="font-mono text-[8px] text-ink/35 uppercase">Owner</p>
                                                        <p className="mt-1 flex items-center gap-1 text-xs font-semibold">
                                                            <UserRound size={11} /> Raka
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-3 divide-x divide-ink/15 sm:grid-cols-1 sm:divide-x-0 sm:divide-y">
                                            <div className="flex flex-col justify-between p-4 sm:p-5">
                                                <p className="font-mono text-[8px] text-ink/35 uppercase">Reported</p>
                                                <p className="mt-5 font-serif text-2xl">09:42</p>
                                            </div>
                                            <div className="flex flex-col justify-between p-4 sm:p-5">
                                                <p className="font-mono text-[8px] text-ink/35 uppercase">Response</p>
                                                <p className="mt-5 font-serif text-2xl">18m</p>
                                            </div>
                                            <div className="flex flex-col justify-between bg-rust p-4 text-white sm:p-5">
                                                <p className="font-mono text-[8px] text-white/55 uppercase">Resolution</p>
                                                <p className="mt-5 flex items-center gap-2 font-serif text-2xl">
                                                    <Clock3 size={15} /> 72%
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3 border-t border-ink/20 px-4 py-3 sm:px-6">
                                        <span className="grid size-7 place-items-center rounded-full bg-ink font-mono text-[8px] text-paper">RK</span>
                                        <p className="flex-1 text-[10px] text-ink/45">
                                            <strong className="text-ink">Raka</strong> moved this issue to verification
                                        </p>
                                        <span className="font-mono text-[8px] text-ink/30">2m ago</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    <div className="flex overflow-hidden border-b border-ink/20 bg-rust py-3 text-white">
                        <div className="flex min-w-max items-center gap-8 px-4 font-mono text-[9px] tracking-[0.17em] uppercase sm:gap-14">
                            <span>Report with evidence</span>
                            <Asterisk size={11} />
                            <span>Decide in context</span>
                            <Asterisk size={11} />
                            <span>Resolve in public</span>
                            <Asterisk size={11} />
                            <span>Release with confidence</span>
                            <Asterisk size={11} />
                            <span>Report with evidence</span>
                        </div>
                    </div>

                    <section id="method" className="scroll-mt-20 border-b border-ink/20">
                        <div className="grid lg:grid-cols-[280px_1fr]">
                            <div className="border-b border-ink/20 p-6 sm:p-10 lg:border-r lg:border-b-0 lg:p-12">
                                <p className="sticky top-24 font-mono text-[9px] tracking-[0.16em] text-rust uppercase">[01] The method</p>
                            </div>
                            <div>
                                {chapters.map((chapter, index) => (
                                    <article
                                        key={chapter.number}
                                        className="group grid border-b border-ink/20 last:border-b-0 md:grid-cols-[110px_1fr_220px]"
                                    >
                                        <div className="flex items-start justify-between border-b border-ink/15 p-6 md:border-r md:border-b-0 md:p-8">
                                            <span className="font-serif text-4xl text-rust">{chapter.number}</span>
                                            <CornerDownRight size={16} className="md:hidden" />
                                        </div>
                                        <div className="p-6 md:p-8 lg:p-12">
                                            <p className="font-mono text-[9px] tracking-[0.15em] text-ink/35 uppercase">{chapter.label}</p>
                                            <h2 className="mt-5 max-w-2xl font-serif text-4xl leading-[1.02] tracking-[-0.035em] sm:text-5xl">
                                                {chapter.title}
                                            </h2>
                                            <p className="mt-6 max-w-xl text-sm leading-6 text-ink/50">{chapter.detail}</p>
                                        </div>
                                        <div className="flex items-end border-t border-ink/15 bg-canvas p-6 md:border-t-0 md:border-l md:p-8">
                                            <p className="font-mono text-[8px] leading-5 tracking-[0.12em] text-ink/40 uppercase">{chapter.note}</p>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        </div>
                    </section>

                    <section id="roles" className="scroll-mt-20 bg-canvas px-5 py-20 sm:px-9 sm:py-28 lg:px-12">
                        <div className="mx-auto max-w-[1320px]">
                            <div className="flex flex-col gap-8 border-b-2 border-ink pb-10 sm:flex-row sm:items-end sm:justify-between">
                                <div>
                                    <p className="font-mono text-[9px] tracking-[0.16em] text-rust uppercase">[02] Shared truth</p>
                                    <h2 className="mt-5 max-w-4xl font-serif text-5xl leading-[0.94] tracking-[-0.045em] sm:text-7xl">
                                        Different jobs.
                                        <br />
                                        <span className="italic">One record.</span>
                                    </h2>
                                </div>
                                <p className="max-w-xs text-xs leading-5 text-ink/50">
                                    No parallel spreadsheets. No status archaeology. Each role enters through the same source of truth.
                                </p>
                            </div>

                            <div className="hidden grid-cols-[1fr_1.2fr_1.2fr_0.7fr] border-b border-ink/30 py-3 font-mono text-[8px] tracking-[0.12em] text-ink/35 uppercase md:grid">
                                <span>Role</span>
                                <span>Sees</span>
                                <span>Acts</span>
                                <span>Signal</span>
                            </div>
                            {roleRows.map((row, index) => (
                                <article
                                    key={row.role}
                                    className="grid gap-4 border-b border-ink/20 py-7 md:grid-cols-[1fr_1.2fr_1.2fr_0.7fr] md:items-center"
                                >
                                    <div className="flex items-center gap-4">
                                        <span className="font-mono text-[9px] text-rust">0{index + 1}</span>
                                        <h3 className="font-serif text-3xl">{row.role}</h3>
                                    </div>
                                    <p className="text-sm text-ink/55">
                                        <span className="mr-2 font-mono text-[8px] text-ink/30 uppercase md:hidden">Sees</span>
                                        {row.sees}
                                    </p>
                                    <p className="text-sm text-ink/55">
                                        <span className="mr-2 font-mono text-[8px] text-ink/30 uppercase md:hidden">Acts</span>
                                        {row.acts}
                                    </p>
                                    <span className="w-fit border border-ink/20 px-3 py-1.5 font-mono text-[8px] tracking-[0.1em] uppercase">
                                        {row.signal}
                                    </span>
                                </article>
                            ))}
                        </div>
                    </section>

                    <section className="grid border-y border-ink/20 lg:grid-cols-[1fr_260px]">
                        <div className="relative overflow-hidden bg-ink px-6 py-20 text-paper sm:px-12 sm:py-28 lg:px-20">
                            <p className="font-mono text-[9px] tracking-[0.16em] text-rust uppercase">The next issue will happen.</p>
                            <h2 className="mt-6 max-w-5xl font-serif text-6xl leading-[0.9] tracking-[-0.055em] sm:text-8xl">
                                Make sure it leaves
                                <br />a useful <span className="text-rust italic">record.</span>
                            </h2>
                            <Link
                                href={primaryHref}
                                className="mt-10 inline-flex h-12 items-center gap-4 bg-paper px-5 font-mono text-[9px] font-semibold tracking-[0.14em] text-ink uppercase hover:bg-rust hover:text-white"
                            >
                                {primaryLabel} <ArrowRight size={15} />
                            </Link>
                        </div>
                        <Link href={primaryHref} className="group hidden place-items-center bg-rust text-white lg:grid">
                            <ArrowRight size={58} strokeWidth={1} className="transition-transform group-hover:translate-x-3" />
                        </Link>
                    </section>
                </main>

                <footer className="grid gap-7 px-5 py-10 font-mono text-[8px] tracking-[0.12em] text-ink/40 uppercase sm:grid-cols-3 sm:px-9 lg:px-12">
                    <p>© {new Date().getFullYear()} Brielle</p>
                    <p className="sm:text-center">Quality workspace / Product operations</p>
                    <div className="flex gap-6 sm:justify-end">
                        <Link href="/login" className="hover:text-rust">
                            Sign in
                        </Link>
                        <Link href="/register" className="hover:text-rust">
                            Register
                        </Link>
                    </div>
                </footer>
            </div>
        </>
    );
}
