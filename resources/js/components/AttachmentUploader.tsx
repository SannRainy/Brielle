import axios from 'axios';
import { useRef, useState } from 'react';

type Attachment = {
    id: string;
    file_name: string;
    file_path: string;
    mime: string;
    size: number;
    created_at?: string;
};

type Props = {
    bugId: string | number;
    initial?: Attachment[];
    onChanged?: (list: Attachment[]) => void;
};

export default function AttachmentUploader({ bugId, initial = [], onChanged }: Props) {
    const [items, setItems] = useState<Attachment[]>(initial);
    const [uploading, setUploading] = useState(false);
    const [err, setErr] = useState<string | null>(null);
    const inputRef = useRef<HTMLInputElement | null>(null);

    const refresh = async () => {
        const { data } = await axios.get(`/developer/bugs/${bugId}/attachments`);
        setItems(data.attachments || []);
        onChanged?.(data.attachments || []);
    };

    const onPick = async (files: FileList | null) => {
        if (!files || !files.length) return;
        setUploading(true);
        setErr(null);
        try {
            const fd = new FormData();
            Array.from(files).forEach((f) => fd.append('files[]', f));
            await axios.post(`/developer/bugs/${bugId}/attachments`, fd, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });
            await refresh();
        } catch (e: any) {
            setErr(e?.response?.data?.message || 'Gagal mengunggah file.');
        } finally {
            setUploading(false);
            if (inputRef.current) inputRef.current.value = '';
        }
    };

    const remove = async (id: string) => {
        if (!confirm('Hapus lampiran ini?')) return;
        await axios.delete(`/developer/attachments/${id}`);
        await refresh();
    };

    const isImage = (mime: string) => /^image\//.test(mime);

    return (
        <div className="space-y-4 border border-dashed border-ink/20 bg-cream/30 p-4">
            {err && <div className="rounded border border-danger/20 bg-danger-soft px-3 py-2 text-sm text-danger">{err}</div>}

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <input
                    ref={inputRef}
                    type="file"
                    multiple
                    accept=".png,.jpg,.jpeg,.webp,.gif,.mp4,.webm,.pdf,.txt,.log"
                    onChange={(e) => onPick(e.target.files)}
                    className="block w-full min-w-0 text-xs text-ink/50 file:mr-3 file:border file:border-ink file:bg-ink file:px-4 file:py-2.5 file:text-[10px] file:font-semibold file:tracking-wider file:text-paper file:uppercase hover:file:bg-rust"
                />
                {uploading && <span className="text-sm text-ink/55">Mengunggah…</span>}
            </div>

            <ul className="grid grid-cols-1 gap-3 min-[380px]:grid-cols-2 md:grid-cols-3">
                {items.map((att) => (
                    <li key={att.id} className="border border-ink/10 bg-paper p-3">
                        <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                                <div className="truncate text-sm font-medium">{att.file_name}</div>
                                <div className="text-xs text-ink/55">{(att.size / 1024).toFixed(1)} KB</div>
                            </div>
                            <button
                                onClick={() => remove(att.id)}
                                className="border border-danger/20 bg-danger-soft px-2 py-1 text-[10px] font-semibold tracking-wide text-danger uppercase hover:bg-danger/15"
                            >
                                hapus
                            </button>
                        </div>
                        <div className="mt-2">
                            {isImage(att.mime) ? (
                                <img src={`/storage/${att.file_path}`} alt={att.file_name} className="h-28 w-full rounded object-cover" />
                            ) : (
                                <a
                                    className="text-xs font-semibold text-rust hover:underline"
                                    href={`/storage/${att.file_path}`}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    Lihat / Unduh
                                </a>
                            )}
                        </div>
                    </li>
                ))}
                {!items.length && <div className="col-span-full text-sm text-ink/55">Belum ada lampiran.</div>}
            </ul>
        </div>
    );
}
