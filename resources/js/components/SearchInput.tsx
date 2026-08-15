import { Search } from 'lucide-react';
import React from 'react';

interface SearchInputProps {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    className?: string;
}

const SearchInput: React.FC<SearchInputProps> = ({ value, onChange, placeholder = 'Cari...', className = '' }) => {
    return (
        <div className={`relative ${className}`}>
            <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-ink/35" />

            <input type="text" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="field-control pl-11" />
        </div>
    );
};

export default SearchInput;
