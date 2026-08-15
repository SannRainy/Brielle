import { Listbox, Transition } from '@headlessui/react';
import { Check, ChevronsUpDown } from 'lucide-react';
import React, { Fragment, useMemo } from 'react';

export interface Option {
    label: string;
    value: string | number;
}

interface FilterDropdownProps {
    value: string | number;
    onChange: (value: string | number) => void;
    options: Option[];
    placeholder?: string;
    widthClassName?: string;
    showResetOption?: boolean;
}

const FilterDropdown: React.FC<FilterDropdownProps> = ({
    value,
    onChange,
    options,
    placeholder = 'Pilih Opsi',
    widthClassName = 'w-full',
    showResetOption = true,
}) => {
    const selectedOption = useMemo(() => options.find((opt) => opt.value === value), [options, value]);

    return (
        <Listbox value={value} onChange={onChange}>
            <div className={`relative ${widthClassName}`}>
                <Listbox.Button className="field-control relative cursor-default pr-10 text-left">
                    <span className="block truncate">{selectedOption ? selectedOption.label : placeholder}</span>
                    <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
                        <ChevronsUpDown className="h-5 w-5 text-ink/35" aria-hidden="true" />
                    </span>
                </Listbox.Button>
                <Transition as={Fragment} leave="transition ease-in duration-100" leaveFrom="opacity-100" leaveTo="opacity-0">
                    <Listbox.Options className="absolute z-20 mt-2 max-h-60 w-full overflow-auto border border-ink/15 bg-paper p-1.5 text-sm focus:outline-none">
                        {showResetOption && (
                            <Listbox.Option
                                className={({ active }) =>
                                    `relative cursor-default py-2.5 pr-4 pl-10 select-none ${active ? 'bg-rust text-paper' : 'text-ink'}`
                                }
                                value=""
                            >
                                {({ selected }) => (
                                    <>
                                        <span className={`block truncate ${selected ? 'font-medium' : 'font-normal'}`}>-- {placeholder} --</span>
                                        {selected && (
                                            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-rust">
                                                <Check className="h-5 w-5" aria-hidden="true" />
                                            </span>
                                        )}
                                    </>
                                )}
                            </Listbox.Option>
                        )}
                        {options.map((option) => (
                            <Listbox.Option
                                key={option.value}
                                className={({ active }) =>
                                    `relative cursor-default py-2.5 pr-4 pl-10 select-none ${active ? 'bg-rust text-paper' : 'text-ink'}`
                                }
                                value={option.value}
                            >
                                {({ selected }) => (
                                    <>
                                        <span className={`block truncate ${selected ? 'font-medium' : 'font-normal'}`}>{option.label}</span>
                                        {selected && (
                                            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-rust">
                                                <Check className="h-5 w-5" aria-hidden="true" />
                                            </span>
                                        )}
                                    </>
                                )}
                            </Listbox.Option>
                        ))}
                    </Listbox.Options>
                </Transition>
            </div>
        </Listbox>
    );
};

export default FilterDropdown;
