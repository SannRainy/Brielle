import AttachmentUploader from '@/components/AttachmentUploader';
import { PriorityBadge, StatusBadge } from '@/components/IssueBadge';
import type { Bug } from '@/types/bug';
import { Dialog, Transition } from '@headlessui/react';
import { usePage } from '@inertiajs/react';
import { Paperclip, X } from 'lucide-react';
import { Fragment, useEffect, useState } from 'react';
import Zoom from 'react-medium-image-zoom';
import 'react-medium-image-zoom/dist/styles.css';

interface BugDetailProps {
    bug: Bug | null;
    isOpen: boolean;
    onClose: () => void;
}

export default function BugDetail({ bug, isOpen, onClose }: BugDetailProps) {
    const { auth } = usePage().props as any;
    const isDeveloper = auth?.user?.role === 'developer';
    const [showAttach, setShowAttach] = useState(false);
    const [attachments, setAttachments] = useState<any[]>(bug?.attachments ?? []);

    useEffect(() => {
        setAttachments(bug?.attachments ?? []);
    }, [bug]);

    if (!bug) return null;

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
                            <Dialog.Panel className="relative max-h-[90vh] w-full max-w-3xl transform overflow-y-auto border border-ink/15 bg-paper p-5 text-left align-middle text-ink transition-all sm:p-6">
                                <button
                                    onClick={onClose}
                                    className="absolute top-4 right-4 grid h-9 w-9 place-items-center border border-ink/15 text-ink/50 hover:border-ink hover:text-ink"
                                    aria-label="Tutup"
                                >
                                    <X className="h-6 w-6" />
                                </button>

                                {/* Header */}
                                <div className="section-header mb-6 pr-10 sm:items-start">
                                    <div>
                                        <p className="section-kicker">Bug detail</p>
                                        <Dialog.Title className="section-heading">{bug.title}</Dialog.Title>
                                        <p className="mt-2 text-sm text-ink/55">
                                            Proyek: <span className="font-semibold text-ink">{bug.project?.name ?? '-'}</span>
                                        </p>
                                        <p className="mt-1 text-xs text-ink/55">
                                            Dilaporkan oleh: <span className="font-medium">{bug.reporter?.name ?? '-'}</span>
                                        </p>
                                    </div>
                                    <div className="flex flex-shrink-0 items-center gap-2">
                                        <PriorityBadge priority={bug.priority as 'low' | 'medium' | 'high' | 'critical'} />
                                        <StatusBadge status={bug.status as 'open' | 'in_progress' | 'resolved' | 'closed'} compact />
                                    </div>
                                </div>

                                {/* Deskripsi */}
                                <div className="border border-ink/10 bg-cream/35 p-4 text-sm leading-7 text-ink/70">
                                    <p>{bug.description}</p>
                                </div>

                                {/* Lampiran (preview read-only yang sudah ada di bug) */}
                                {Array.isArray(attachments) && attachments.length > 0 && (
                                    <div className="mt-6">
                                        <h3 className="mb-4 flex items-center gap-2 border-b border-line pb-2 text-base font-semibold text-ink">
                                            <Paperclip className="h-4 w-4" />
                                            Lampiran
                                        </h3>
                                        <div className="grid grid-cols-1 gap-3 min-[380px]:grid-cols-2 sm:grid-cols-3 md:grid-cols-4">
                                            {attachments.map((att: any) => (
                                                <Zoom key={att.id}>
                                                    <img
                                                        src={`/storage/${att.file_path}`}
                                                        alt={att.file_name}
                                                        className="h-24 w-full cursor-zoom-in border border-ink/10 object-cover"
                                                        loading="lazy"
                                                    />
                                                </Zoom>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Aksi khusus developer */}
                                {isDeveloper && (
                                    <div className="mt-8 flex flex-wrap gap-3 border-t pt-6">
                                        <button onClick={() => setShowAttach((v) => !v)} className="secondary-action" type="button">
                                            {showAttach ? 'Tutup Lampiran' : 'Kelola Lampiran'}
                                        </button>
                                    </div>
                                )}

                                {/* Panel uploader lampiran (developer) */}
                                {isDeveloper && showAttach && (
                                    <div className="mt-4">
                                        <AttachmentUploader bugId={bug.id} initial={attachments as any[]} onChanged={setAttachments} />
                                    </div>
                                )}
                            </Dialog.Panel>
                        </Transition.Child>
                    </div>
                </div>
            </Dialog>
        </Transition>
    );
}
