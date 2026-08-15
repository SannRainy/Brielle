import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';

interface Props {
    id?: string;
    value: string;
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
    required?: boolean;
    className?: string;
    error?: string;
}
export default function PasswordInput({ id = 'password', value, onChange, required = false, className = '', error }: Props) {
    const [visible, setVisible] = useState(false);
    return (
        <div>
            <div className="relative">
                <input
                    id={id}
                    type={visible ? 'text' : 'password'}
                    value={value}
                    onChange={onChange}
                    required={required}
                    autoComplete={id.includes('confirmation') ? 'new-password' : 'current-password'}
                    placeholder="Masukkan password"
                    className={`field-control pr-12 ${error ? 'border-danger focus:border-danger' : ''} ${className}`}
                />
                <button
                    type="button"
                    onClick={() => setVisible((value) => !value)}
                    className="absolute inset-y-0 right-0 grid w-12 place-items-center text-ink/35 hover:text-ink"
                    aria-label={visible ? 'Sembunyikan password' : 'Tampilkan password'}
                >
                    {visible ? <Eye size={18} /> : <EyeOff size={18} />}
                </button>
            </div>
            {error && <p className="mt-2 text-xs font-medium text-danger">{error}</p>}
        </div>
    );
}
