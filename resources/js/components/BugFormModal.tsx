import { Dialog, Transition } from '@headlessui/react';
import { Fragment, useEffect, useState } from 'react';

const CheckIcon = () => (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
    </svg>
);

type Project = { id: number | string; name: string };
type User = { id: number | string; name: string; role: 'developer' | 'client' | 'admin' };
type BugType = 'Tampilan' | 'Performa' | 'Fitur' | 'Keamanan' | 'Error' | 'Lainnya';

type BugFormData = {
    title: string;
    description: string;
    attachments: (File | string | null)[];
    priority: 'low' | 'medium' | 'high' | 'critical';
    status: 'open' | 'in_progress' | 'resolved' | 'closed';
    type: BugType | '';
    project_id: string | number;
    reported_by: string | number;
    assigned_to: string | number;
    resolved_at: string | null;
    due_at: string | null;
};

type FrontEndErrors = Partial<Record<'title' | 'description' | 'project_id' | 'type', string>>;

interface BugFormModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (e: React.FormEvent) => void;
    isEditing: boolean;
    form?: {
        data: BugFormData;
        setData: (field: keyof BugFormData, value: any) => void;
        errors: Partial<Record<keyof BugFormData, string>>;
        processing: boolean;
    };
    projects: Project[];
    users: User[];
}

export default function BugFormModal({ isOpen, onClose, onSubmit, form, projects, users }: BugFormModalProps) {
    const [step, setStep] = useState(1);
    useEffect(() => {
        if (isOpen) setStep(1);
    }, [isOpen]);

    const [frontEndErrors, setFrontEndErrors] = useState<FrontEndErrors>({});

    if (!form) return null;

    const handleClose = () => {
        setStep(1);
        setFrontEndErrors({});
        onClose();
    };

    const handleNextStep = () => {
        const errors: FrontEndErrors = {};
        if (!form.data.title.trim()) errors.title = 'Judul wajib diisi.';
        if (!form.data.description.trim()) errors.description = 'Deskripsi wajib diisi.';
        if (!form.data.project_id) errors.project_id = 'Proyek wajib dipilih.';
        if (!form.data.type) errors.type = 'Jenis bug wajib dipilih.';
        setFrontEndErrors(errors);
        if (Object.keys(errors).length === 0) setStep(2);
    };

    const setDataAndClearError = (field: keyof BugFormData, value: any) => {
        form.setData(field, value);
        if (frontEndErrors[field as keyof FrontEndErrors]) {
            setFrontEndErrors((prev) => ({ ...prev, [field]: undefined }));
        }
    };

    const renderAttachmentInfo = () => {
        if (!form.data.attachments || form.data.attachments.length === 0) return null;
        return (
            <div className="mt-3 space-y-2">
                {(form.data.attachments as (File | string)[]).map((file, index) => (
                    <div key={index} className="nested-surface flex items-center justify-between p-3 text-sm text-ink">
                        <span className="truncate">
                            {file instanceof File ? (
                                file.name
                            ) : (
                                <a href={file} target="_blank" rel="noopener noreferrer" className="font-semibold text-rust hover:underline">
                                    Lihat attachment {index + 1}
                                </a>
                            )}
                        </span>
                        <button
                            type="button"
                            onClick={() => {
                                const updated = [...(form.data.attachments as (File | string)[])];
                                updated.splice(index, 1);
                                form.setData('attachments', updated);
                            }}
                            className="ml-4 flex-shrink-0 text-xs font-semibold text-danger hover:text-danger/75"
                        >
                            Hapus
                        </button>
                    </div>
                ))}
            </div>
        );
    };

    return (
        <Transition appear show={isOpen} as={Fragment}>
            <Dialog as="div" className="relative z-50" onClose={handleClose}>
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
                                        <p className="section-kicker">Issue management</p>
                                        <Dialog.Title className="section-heading">Detail bug</Dialog.Title>
                                    </div>
                                </div>
                                <div className="mx-auto mb-8 w-full max-w-md">
                                    <div className="flex items-center">
                                        <div
                                            className={`flex h-8 w-8 items-center justify-center border text-xs font-semibold transition-colors duration-300 ${step >= 1 ? 'border-ink bg-ink text-paper' : 'border-ink/15 bg-cream text-ink/40'}`}
                                        >
                                            {step > 1 ? <CheckIcon /> : '1'}
                                        </div>
                                        <p
                                            className={`ml-2 text-sm font-semibold transition-colors duration-300 ${step >= 1 ? 'text-ink' : 'text-ink/35'}`}
                                        >
                                            Detail Bug
                                        </p>
                                        <div
                                            className={`mx-4 flex-auto border-t text-sm transition-colors duration-300 ${step > 1 ? 'border-rust' : 'border-ink/15'}`}
                                        ></div>
                                        <div
                                            className={`flex h-8 w-8 items-center justify-center border text-xs font-semibold transition-colors duration-300 ${step >= 2 ? 'border-ink bg-ink text-paper' : 'border-ink/15 bg-cream text-ink/40'}`}
                                        >
                                            2
                                        </div>
                                        <p
                                            className={`ml-2 text-sm font-semibold transition-colors duration-300 ${step >= 2 ? 'text-ink' : 'text-ink/35'}`}
                                        >
                                            Lampiran
                                        </p>
                                    </div>
                                </div>
                                <form onSubmit={onSubmit} className="space-y-6">
                                    {step === 1 && (
                                        <div className="space-y-4">
                                            <div>
                                                <label className="form-label">Judul</label>
                                                <input
                                                    type="text"
                                                    value={form.data.title}
                                                    onChange={(e) => setDataAndClearError('title', e.target.value)}
                                                    className="field-control mt-2"
                                                />
                                                {(frontEndErrors.title || form.errors.title) && (
                                                    <p className="form-error">{frontEndErrors.title || form.errors.title}</p>
                                                )}
                                            </div>
                                            <div>
                                                <label className="form-label">Deskripsi</label>
                                                <textarea
                                                    value={form.data.description}
                                                    onChange={(e) => setDataAndClearError('description', e.target.value)}
                                                    rows={4}
                                                    className="textarea-control mt-2"
                                                />
                                                {(frontEndErrors.description || form.errors.description) && (
                                                    <p className="form-error">{frontEndErrors.description || form.errors.description}</p>
                                                )}
                                            </div>
                                            <div className="grid grid-cols-1 gap-4 pt-2 md:grid-cols-3">
                                                <div className="md:col-span-1">
                                                    <label className="form-label">Prioritas</label>
                                                    <select
                                                        value={form.data.priority}
                                                        onChange={(e) => form.setData('priority', e.target.value as BugFormData['priority'])}
                                                        className="field-control mt-2"
                                                    >
                                                        <option value="low">Low</option>
                                                        <option value="medium">Medium</option>
                                                        <option value="high">High</option>
                                                        <option value="critical">Critical</option>
                                                    </select>
                                                </div>
                                                <div className="md:col-span-1">
                                                    <label className="form-label">Jenis bug</label>
                                                    <select
                                                        value={form.data.type}
                                                        onChange={(e) => setDataAndClearError('type', e.target.value as BugFormData['type'])}
                                                        className="field-control mt-2"
                                                    >
                                                        <option value="">Pilih Jenis</option>
                                                        <option value="Tampilan">Tampilan</option>
                                                        <option value="Performa">Performa</option>
                                                        <option value="Fitur">Fitur</option>
                                                        <option value="Keamanan">Keamanan</option>
                                                        <option value="Error">Error</option>
                                                        <option value="Lainnya">Lainnya</option>
                                                    </select>
                                                    {(frontEndErrors.type || form.errors.type) && (
                                                        <p className="form-error">{frontEndErrors.type || form.errors.type}</p>
                                                    )}
                                                </div>
                                                <div className="md:col-span-1">
                                                    <label className="form-label">Project</label>
                                                    <select
                                                        value={form.data.project_id}
                                                        onChange={(e) => setDataAndClearError('project_id', e.target.value)}
                                                        className="field-control mt-2"
                                                    >
                                                        <option value="">Pilih project</option>
                                                        {projects.map((p) => (
                                                            <option key={p.id} value={p.id}>
                                                                {p.name}
                                                            </option>
                                                        ))}
                                                    </select>
                                                    {(frontEndErrors.project_id || form.errors.project_id) && (
                                                        <p className="form-error">{frontEndErrors.project_id || form.errors.project_id}</p>
                                                    )}
                                                </div>
                                                <div className="md:col-span-2">
                                                    <label className="form-label">Ditugaskan ke</label>
                                                    <select
                                                        value={form.data.assigned_to}
                                                        onChange={(e) => form.setData('assigned_to', e.target.value)}
                                                        className="field-control mt-2"
                                                    >
                                                        <option value="">Pilih User</option>
                                                        {users
                                                            .filter((u) => u.role === 'developer')
                                                            .map((u) => (
                                                                <option key={u.id} value={u.id}>
                                                                    {u.name}
                                                                </option>
                                                            ))}
                                                    </select>
                                                </div>
                                                <div className="md:col-span-1">
                                                    <label className="form-label">Deadline</label>
                                                    <input
                                                        type="datetime-local"
                                                        value={(form.data.due_at as any) || ''}
                                                        onChange={(e) => form.setData('due_at', e.target.value || null)}
                                                        className="field-control mt-2"
                                                    />
                                                    {form.errors.due_at && <p className="form-error">{form.errors.due_at}</p>}
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                    {step === 2 && (
                                        <div className="flex min-h-72 flex-col justify-center">
                                            <label className="form-label mb-2">Lampiran (opsional)</label>
                                            <div className="flex flex-grow flex-col justify-center border border-dashed border-ink/25 bg-cream/35 px-5 py-8">
                                                <div className="text-center">
                                                    <svg
                                                        className="mx-auto h-12 w-12 text-ink/35"
                                                        stroke="currentColor"
                                                        fill="none"
                                                        viewBox="0 0 48 48"
                                                        aria-hidden="true"
                                                    >
                                                        <path
                                                            d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8"
                                                            strokeWidth={2}
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                        />
                                                    </svg>
                                                    <div className="mt-4 flex justify-center text-sm leading-6 text-ink/55">
                                                        <label
                                                            htmlFor="attachment-upload"
                                                            className="relative cursor-pointer font-semibold text-rust hover:text-ink"
                                                        >
                                                            <span>Upload beberapa file</span>
                                                            <input
                                                                id="attachment-upload"
                                                                name="attachment"
                                                                type="file"
                                                                className="sr-only"
                                                                multiple
                                                                onChange={(e) => {
                                                                    const files = e.target.files ? Array.from(e.target.files) : [];
                                                                    const existing = Array.isArray(form.data.attachments)
                                                                        ? form.data.attachments
                                                                        : [];
                                                                    form.setData('attachments', [...existing, ...files]);
                                                                }}
                                                            />
                                                        </label>
                                                        <p className="pl-1">atau seret dan lepas</p>
                                                    </div>
                                                    <p className="text-xs leading-5 text-ink/55">PNG, JPG, GIF, PDF hingga 10MB</p>
                                                </div>
                                            </div>
                                            {renderAttachmentInfo()}
                                            {form.errors.attachments && <p className="form-error">{form.errors.attachments}</p>}
                                        </div>
                                    )}
                                    <div className="flex flex-col-reverse gap-2 border-t border-ink/6 pt-5 sm:flex-row sm:justify-end">
                                        {step === 1 && (
                                            <>
                                                <button type="button" onClick={handleClose} className="secondary-action">
                                                    Batal
                                                </button>
                                                <button type="button" onClick={handleNextStep} className="primary-action">
                                                    Lanjutkan
                                                </button>
                                            </>
                                        )}
                                        {step === 2 && (
                                            <>
                                                <button type="button" onClick={() => setStep(1)} className="secondary-action">
                                                    Kembali
                                                </button>
                                                <button type="submit" disabled={form.processing} className="primary-action">
                                                    {form.processing ? 'Menyimpan...' : 'Simpan'}
                                                </button>
                                            </>
                                        )}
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
