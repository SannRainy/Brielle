import PageHeader from '@/components/PageHeader';
import AppLayout from '@/layouts/app-layout';
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Save } from 'lucide-react';
import { FormEvent } from 'react';

type Client = { id: number; name: string; email?: string };
type Project = { id: number; name: string; description?: string | null; client_id: number };

export default function ProjectForm({ clients, project }: { clients: Client[]; project?: Project }) {
    const editing = Boolean(project);
    const { data, setData, post, put, processing, errors } = useForm({
        name: project?.name ?? '',
        description: project?.description ?? '',
        client_id: project?.client_id ? String(project.client_id) : '',
    });

    const submit = (event: FormEvent) => {
        event.preventDefault();
        if (project) put(route('projects.update', project.id));
        else post(route('projects.store'));
    };

    return (
        <AppLayout>
            <Head title={editing ? 'Edit Project' : 'New Project'} />
            <div className="app-page">
                <PageHeader
                    eyebrow="Project workspace"
                    title={editing ? 'Edit project' : 'Project baru'}
                    description="Tetapkan pemilik, konteks, dan ruang lingkup project dalam satu catatan yang jelas."
                    actions={
                        <Link href={route('projects.index')} className="secondary-action">
                            <ArrowLeft size={15} /> Kembali
                        </Link>
                    }
                />

                <form onSubmit={submit} className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
                    <section className="surface-card p-5 sm:p-7">
                        <div className="section-header">
                            <div>
                                <p className="section-kicker">General information</p>
                                <h2 className="section-heading">Detail project</h2>
                            </div>
                        </div>
                        <div className="mt-6 grid gap-5">
                            <label className="form-label">
                                Nama project
                                <input
                                    className="field-control mt-2"
                                    value={data.name}
                                    onChange={(event) => setData('name', event.target.value)}
                                    required
                                />
                                {errors.name && <span className="form-error">{errors.name}</span>}
                            </label>
                            <label className="form-label">
                                Deskripsi
                                <textarea
                                    className="textarea-control mt-2 min-h-44"
                                    value={data.description}
                                    onChange={(event) => setData('description', event.target.value)}
                                />
                                {errors.description && <span className="form-error">{errors.description}</span>}
                            </label>
                        </div>
                    </section>

                    <aside className="surface-card h-fit p-5 sm:p-6">
                        <p className="section-kicker">Ownership</p>
                        <h2 className="section-heading">Client</h2>
                        <p className="section-copy">Project dan notifikasi perubahan akan terhubung dengan akun ini.</p>
                        <label className="form-label mt-6">
                            Pilih client
                            <select
                                className="field-control mt-2"
                                value={data.client_id}
                                onChange={(event) => setData('client_id', event.target.value)}
                                required
                            >
                                <option value="">Pilih client</option>
                                {clients.map((client) => (
                                    <option key={client.id} value={client.id}>
                                        {client.name}
                                        {client.email ? ` - ${client.email}` : ''}
                                    </option>
                                ))}
                            </select>
                            {errors.client_id && <span className="form-error">{errors.client_id}</span>}
                        </label>
                        <button type="submit" disabled={processing} className="primary-action mt-6 w-full">
                            <Save size={15} /> {processing ? 'Menyimpan...' : editing ? 'Simpan perubahan' : 'Buat project'}
                        </button>
                    </aside>
                </form>
            </div>
        </AppLayout>
    );
}
