import { Dialog, Transition } from '@headlessui/react';
import { X } from 'lucide-react';
import { Fragment } from 'react';
import FilterDropdown, { Option } from './DropDownForm';

type Client = {
    id: number;
    name: string;
};

interface Props {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (e: React.FormEvent) => void;
    isEditing: boolean;
    processing: boolean;
    data: {
        name: string;
        description: string;
        client_id: string | number;
    };
    setData: (field: string, value: any) => void;
    errors?: Record<string, string>;
    clients: Client[];
}

export default function ProjectFormModal({ isOpen, onClose, onSubmit, isEditing, processing, data, setData, errors = {}, clients }: Props) {
    const clientOptions: Option[] = clients.map((client) => ({
        value: client.id,
        label: client.name,
    }));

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
                            <Dialog.Panel className="max-h-[90vh] w-full max-w-lg transform overflow-y-auto border border-ink/15 bg-paper p-5 text-left text-ink transition-all sm:p-6">
                                <div className="section-header items-start sm:items-start">
                                    <div>
                                        <p className="section-kicker">Project workspace</p>
                                        <Dialog.Title as="h3" className="section-heading">
                                            {isEditing ? 'Edit project' : 'Tambah project baru'}
                                        </Dialog.Title>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={onClose}
                                        className="grid h-9 w-9 shrink-0 place-items-center border border-ink/15 text-ink/50 hover:border-ink hover:text-ink"
                                    >
                                        <X size={17} />
                                    </button>
                                </div>

                                <form onSubmit={onSubmit} className="mt-6 space-y-5">
                                    <div>
                                        <label htmlFor="name" className="form-label">
                                            Nama Project
                                        </label>
                                        <input
                                            id="name"
                                            type="text"
                                            value={data.name}
                                            onChange={(e) => setData('name', e.target.value)}
                                            className="field-control mt-2"
                                        />
                                        {errors.name && <p className="form-error">{errors.name}</p>}
                                    </div>

                                    <div>
                                        <label htmlFor="description" className="form-label">
                                            Deskripsi
                                        </label>
                                        <textarea
                                            id="description"
                                            rows={3}
                                            value={data.description}
                                            onChange={(e) => setData('description', e.target.value)}
                                            className="textarea-control mt-2"
                                        />
                                        {errors.description && <p className="form-error">{errors.description}</p>}
                                    </div>

                                    <div>
                                        <label htmlFor="client" className="form-label mb-2">
                                            Client
                                        </label>
                                        <FilterDropdown
                                            placeholder="Pilih Client"
                                            options={clientOptions}
                                            value={data.client_id}
                                            onChange={(value) => setData('client_id', value)}
                                        />
                                        {errors.client_id && <p className="form-error">{errors.client_id}</p>}
                                    </div>

                                    <div className="mt-6 flex flex-col-reverse gap-2 border-t border-ink/6 pt-5 sm:flex-row sm:justify-end">
                                        <button type="button" onClick={onClose} className="secondary-action">
                                            Batal
                                        </button>
                                        <button type="submit" disabled={processing} className="primary-action">
                                            {processing ? 'Menyimpan...' : isEditing ? 'Simpan perubahan' : 'Simpan project'}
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
