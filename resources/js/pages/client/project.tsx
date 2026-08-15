import PageHeader from '@/components/PageHeader';
import ProjectDetailModal from '@/components/ProjectDetail';
import ProjectTable from '@/components/ProjectTable';
import AppLayout from '@/layouts/app-layout';
import { useTour } from '@/tour/TourProvider';
import { Head, usePage } from '@inertiajs/react';
import axios from 'axios';
import { LoaderCircle, PlayCircle } from 'lucide-react';
import { useState } from 'react';

type Project = {
    id: number;
    name: string;
    description: string | null;
    client_id: number;
    client?: { id: number; name: string };
    bugs?: any[];
};

type PageProps = {
    projects?: Project[];
};

export default function ClientProjectsPage() {
    const { projects: projectsFromProps } = usePage<PageProps>().props;
    const projects = projectsFromProps ?? [];
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [isLoadingDetail, setIsLoadingDetail] = useState(false);
    const { start } = useTour();

    const runTour = () => {
        start(
            [
                {
                    element: '[data-tour="projects-title"]',
                    popover: { title: 'Project Saya', description: 'Semua project yang kamu miliki dan pantau.' },
                },
                {
                    element: '[data-tour="projects-table"]',
                    popover: { title: 'Daftar Project', description: 'Klik sebuah project untuk melihat detail, bug, dan aktivitas.' },
                },
            ],
            { cursor: false, headerOffsetPx: 64 },
        );
    };

    const openDetail = async (project: Project) => {
        setIsLoadingDetail(true);
        setSelectedProject(null);
        try {
            const { data } = await axios.get(`/client/project/${project.id}`);
            setSelectedProject(data.project);
        } catch {
            alert('Gagal memuat detail project. Silakan coba lagi.');
        } finally {
            setIsLoadingDetail(false);
        }
    };

    const closeDetail = () => setSelectedProject(null);

    return (
        <AppLayout>
            <Head title="Project Saya" />
            <div className="app-page">
                <div data-tour="projects-title">
                    <PageHeader
                        eyebrow="My portfolio"
                        title="Project saya"
                        description={`${projects.length} project sedang Anda pantau.`}
                        actions={
                            <button onClick={runTour} className="secondary-action">
                                <PlayCircle size={17} /> Panduan
                            </button>
                        }
                    />
                </div>
                {isLoadingDetail && (
                    <div className="mb-5 flex items-center gap-2 border border-rust/20 bg-rust/5 p-4 text-sm font-semibold text-rust">
                        <LoaderCircle size={17} className="animate-spin" /> Memuat detail project...
                    </div>
                )}
                <div data-tour="projects-table">
                    <ProjectTable projects={projects} context="client" onDetail={openDetail} />
                </div>
            </div>
            {selectedProject && (
                <div data-tour="project-detail-modal">
                    <ProjectDetailModal project={selectedProject} onClose={closeDetail} />
                </div>
            )}
        </AppLayout>
    );
}
