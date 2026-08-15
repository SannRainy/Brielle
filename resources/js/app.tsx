import { initializeTheme } from '@/hooks/use-appearance';
import { palette } from '@/lib/palette';
import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { createRoot } from 'react-dom/client';
import '../css/app.css';
import { TourProvider } from './tour/TourProvider';

const pages = import.meta.glob(['./pages/**/*.tsx', './Pages/**/*.tsx']);

initializeTheme();

createInertiaApp({
    resolve: (name) => resolvePageComponent(`./pages/${name}.tsx`, pages),
    setup({ el, App, props }) {
        createRoot(el).render(
            <TourProvider>
                <App {...props} />
            </TourProvider>,
        );
    },
    progress: { color: palette.rust },
});
