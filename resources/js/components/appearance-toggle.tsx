import { useAppearance } from '@/hooks/use-appearance';
import { Moon, Sun } from 'lucide-react';

export default function AppearanceToggle({ language = 'id' }: { language?: 'id' | 'en' }) {
    const { appearance, updateAppearance } = useAppearance();
    const isDark =
        appearance === 'dark' ||
        (appearance === 'system' && typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    const label = language === 'en' ? (isDark ? 'Light' : 'Dark') : isDark ? 'Terang' : 'Gelap';
    const actionLabel = language === 'en' ? `Switch to ${isDark ? 'light' : 'dark'} mode` : `Aktifkan mode ${isDark ? 'terang' : 'gelap'}`;

    return (
        <button
            type="button"
            onClick={() => updateAppearance(isDark ? 'light' : 'dark')}
            className="inline-flex h-10 items-center gap-2 border border-ink/20 bg-paper/80 px-3 text-[10px] font-semibold tracking-[0.12em] text-ink uppercase backdrop-blur transition hover:border-rust hover:text-rust"
            aria-label={actionLabel}
            title={actionLabel}
        >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
            <span className="hidden sm:inline">{label}</span>
        </button>
    );
}
