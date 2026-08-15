import type { BugFormData } from '@/pages/client/bug';
import { Dialog, Transition } from '@headlessui/react';
import React, { Fragment, useEffect, useState } from 'react';

// --- TYPE DEFINITIONS ---
type Project = { id: number; name: string };
type User = { id: number; name: string; role: 'developer' | 'client' | 'admin' };
type Attachment = { id: number; file_path: string; file_name: string };
type Bug = { attachments?: Attachment[] };

interface BugFormModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (e: React.FormEvent) => void;
    isEditing: boolean;
    form: {
        data: BugFormData;
        setData: (field: keyof BugFormData, value: any) => void;
        errors: Partial<Record<keyof BugFormData, string>>;
        processing: boolean;
    };
    projects: Project[];
    users: User[];
    editingBug: Bug | null;
}

export default function BugFormModal({ isOpen, onClose, onSubmit, isEditing, form, projects, users, editingBug }: BugFormModalProps) {
    const [imagePreview, setImagePreview] = useState<string[]>([]);

    useEffect(() => {
        if (!form.data.attachments || form.data.attachments.length === 0) {
            setImagePreview([]);
            return;
        }
        const newPreviews: string[] = [];
        Array.from(form.data.attachments).forEach((file) => {
            const reader = new FileReader();
            reader.onloadend = () => {
                newPreviews.push(reader.result as string);
                if (newPreviews.length === form.data.attachments.length) {
                    setImagePreview(newPreviews);
                }
            };
            reader.readAsDataURL(file);
        });
        return () => {
            newPreviews.forEach((url) => URL.revokeObjectURL(url));
        };
    }, [form.data.attachments]);

    return (
        <Transition appear show={isOpen} as={Fragment}>
            <Dialog as="div" className="relative z-50" onClose={onClose}>
                <Transition.Child
                    as={Fragment}
                    enter="ease-out duration-300"
                    enterFrom="opacity-0"
                    enterTo="opacity-100"
                    leave="ease-in duration-200"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                >
                    <div className="fixed inset-0 bg-ink/65" />
                </Transition.Child>
                <div className="fixed inset-0 overflow-y-auto">
                    <div className="flex min-h-full items-center justify-center p-3 text-center sm:p-6">
                        <Transition.Child
                            as={Fragment}
                            enter="ease-out duration-300"
                            enterFrom="opacity-0 scale-95"
                            enterTo="opacity-100 scale-100"
                            leave="ease-in duration-200"
                            leaveFrom="opacity-100 scale-100"
                            leaveTo="opacity-0 scale-95"
                        >
                            <Dialog.Panel className="max-h-[92vh] w-full max-w-2xl transform overflow-y-auto border border-ink/15 bg-paper p-5 text-left align-middle text-ink transition-all sm:p-6">
                                <div className="section-header mb-6">
                                    <div>
                                        <p className="section-kicker">Product report</p>
                                        <Dialog.Title as="h3" className="section-heading">
                                            {isEditing ? 'Edit Laporan Bug' : 'Buat Laporan Bug Baru'}
                                        </Dialog.Title>
                                    </div>
                                </div>
                                <form onSubmit={onSubmit} className="space-y-6">
                                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                        <div>
                                            <label className="form-label">Project</label>
                                            <select
                                                value={form.data.project_id}
                                                onChange={(e) => form.setData('project_id', e.target.value)}
                                                className="field-control mt-2"
                                            >
                                                <option value="">Pilih Project</option>
                                                {projects.map((p) => (
                                                    <option key={p.id} value={p.id}>
                                                        {p.name}
                                                    </option>
                                                ))}
                                            </select>
                                            {form.errors.project_id && <p className="form-error">{form.errors.project_id}</p>}
                                        </div>
                                        <div className="md:col-span-2">
                                            <label className="form-label">Judul masalah</label>
                                            <textarea
                                                name="title"
                                                value={form.data.title}
                                                onChange={(e) => form.setData('title', e.target.value)}
                                                rows={1}
                                                required
                                                className="field-control mt-2"
                                            />
                                            {form.errors.title && <p className="form-error">{form.errors.title}</p>}
                                        </div>
                                        <div className="md:col-span-2">
                                            <label className="form-label">Detail bug</label>
                                            <textarea
                                                name="description"
                                                value={form.data.description}
                                                onChange={(e) => form.setData('description', e.target.value)}
                                                rows={4}
                                                className="textarea-control mt-2"
                                                required
                                            />
                                            {form.errors.description && <p className="form-error">{form.errors.description}</p>}
                                        </div>
                                        <div className="md:col-span-2">
                                            <label className="form-label">Lampiran screenshot (opsional)</label>
                                            <div className="mt-2 flex items-center">
                                                <label htmlFor="attachments" className="primary-action">
                                                    Pilih file
                                                </label>
                                                <span className="ml-3 text-sm text-ink/55">
                                                    {form.data.attachments?.length
                                                        ? `${form.data.attachments.length} file dipilih`
                                                        : 'Belum ada file dipilih'}
                                                </span>
                                            </div>
                                            <input
                                                id="attachments"
                                                type="file"
                                                multiple
                                                accept="image/*"
                                                onChange={(e) => form.setData('attachments', e.target.files ? Array.from(e.target.files) : [])}
                                                className="hidden"
                                            />
                                            {form.errors.attachments && <p className="form-error">{form.errors.attachments}</p>}
                                            {isEditing && editingBug?.attachments && editingBug.attachments.length > 0 && (
                                                <div className="mt-4">
                                                    <p className="mb-2 text-sm font-medium text-ink/55">Lampiran Saat Ini:</p>
                                                    <div className="flex flex-wrap gap-3">
                                                        {editingBug.attachments.map((att) => (
                                                            <a
                                                                key={att.id}
                                                                href={att.file_path}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="text-sm font-semibold text-rust hover:underline"
                                                            >
                                                                {att.file_name}
                                                            </a>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}
                                            {imagePreview.length > 0 && (
                                                <div className="mt-4">
                                                    <p className="mb-2 text-sm font-medium text-ink/55">Preview Tambahan:</p>
                                                    <div className="flex flex-wrap gap-3">
                                                        {imagePreview.map((src, idx) => (
                                                            <img
                                                                key={idx}
                                                                src={src}
                                                                alt="Preview"
                                                                className="h-24 w-24 rounded-md border object-cover p-1"
                                                            />
                                                        ))}
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    <div className="flex flex-col-reverse gap-2 border-t border-ink/6 pt-5 sm:flex-row sm:justify-end">
                                        <button type="button" onClick={onClose} className="secondary-action">
                                            Batal
                                        </button>
                                        <button type="submit" disabled={form.processing} className="primary-action">
                                            {form.processing ? 'Menyimpan...' : 'Simpan'}
                                        </button>
                                    </div>
                                </form>
                            </Dialog.Panel>
                        </Transition.Child>
                    </div>
                </div>
            </Dialog>
        </Transition>
    );
}
