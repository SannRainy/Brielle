import ProjectFormModal from '@/components/FormProject';
import PageHeader from '@/components/PageHeader';
import ProjectDetailModal from '@/components/ProjectDetail';
import ProjectTable from '@/components/ProjectTable';
import AppLayout from '@/layouts/app-layout';
import { useTour } from '@/tour/TourProvider';
import { Head, useForm, usePage } from '@inertiajs/react';
import axios from 'axios';
import { Plus } from 'lucide-react';
import { useState } from 'react';

type Project = {
    id: number;
    name: string;
    description: string | null;
    client_id: number;
    client?: { id: number; name: string };
    bugs?: any[];
};

type Client = { id: number; name: string };

interface CustomPageProps {
    projects: Project[];
    clients: Client[];
    flash?: { success?: string };
    errors?: Record<string, string>;
    [key: string]: unknown;
}

export default function ProjectIndex() {
    const { projects = [], clients = [], flash = {}, errors = {} } = usePage<CustomPageProps>().props;

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProjectId, setEditingProjectId] = useState<number | null>(null);
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [isLoadingDetail, setIsLoadingDetail] = useState(false);
    const { start } = useTour();

    const openDetailModal = async (project: Project) => {
        setIsLoadingDetail(true);
        setSelectedProject(null);
        try {
            const response = await axios.get(route('projects.show', project.id));
            setSelectedProject(response.data.project);
        } catch (error) {
            console.error('Gagal memuat detail project:', error);
            alert('Gagal memuat detail project. Silakan coba lagi.');
        } finally {
            setIsLoadingDetail(false);
        }
    };

    const closeDetailModal = () => {
        setSelectedProject(null);
    };

    const { data, setData, post, put, reset, delete: destroy, processing } = useForm({ name: '', description: '', client_id: '' });

    const openModalForCreate = () => {
        reset();
        setEditingProjectId(null);
        setIsModalOpen(true);
    };

    const openModalForEdit = (project: Project) => {
        setData({ name: project.name, description: project.description ?? '', client_id: project.client_id.toString() });
        setEditingProjectId(project.id);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setTimeout(() => reset(), 300);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const options = { onSuccess: () => closeModal(), preserveScroll: true };
        if (editingProjectId) put(route('projects.update', editingProjectId), options);
        else post(route('projects.store'), options);
    };

    const handleDelete = (project: Project) => {
        if (confirm('Apakah Anda yakin ingin menghapus project ini?')) {
            destroy(route('projects.destroy', project.id), { preserveScroll: true });
        }
    };

    const runTour = () => {
        start(
            [
                {
                    element: '[data-tour="add-project"]',
                    popover: { title: 'Tambah Project', description: 'Buat project baru untuk mulai melacak bug.' },
                },
                {
                    element: '[data-tour="projects-table"]',
                    popover: { title: 'Daftar Project', description: 'Klik baris untuk melihat detail project.' },
                },
            ],
            { cursor: false, headerOffsetPx: 64 },
        );
    };

    return (
        <AppLayout>
            <Head title="Manajemen Project" />

            <div className="app-page">
                <PageHeader
                    eyebrow="Workspace portfolio"
                    title="Manajemen project"
                    description={`${projects.length} project aktif berada dalam pengawasan tim.`}
                    actions={
                        <>
                            <button onClick={runTour} className="secondary-action">
                                Tutorial
                            </button>
                            <button data-tour="add-project" onClick={openModalForCreate} className="primary-action">
                                <Plus size={20} />
                                Tambah Project
                            </button>
                        </>
                    }
                />

                {flash?.success && (
                    <div className="mb-5 border border-ink/15 bg-skywash p-4 text-sm font-semibold text-ink" role="alert">
                        {flash.success}
                    </div>
                )}

                <div data-tour="projects-table">
                    <ProjectTable projects={projects} context="admin" onEdit={openModalForEdit} onDelete={handleDelete} onDetail={openDetailModal} />
                </div>
            </div>

            <ProjectFormModal
                isOpen={isModalOpen}
                onClose={closeModal}
                onSubmit={handleSubmit}
                isEditing={!!editingProjectId}
                processing={processing}
                data={data}
                setData={setData}
                errors={errors}
                clients={clients}
            />

            {selectedProject && (
                <div>
                    <ProjectDetailModal project={selectedProject} onClose={closeDetailModal} />
                </div>
            )}
        </AppLayout>
    );
}
