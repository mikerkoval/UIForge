import React from 'react'

interface TextInputProps {
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
    placeholder?: string;
    disabled?: boolean;
    error?: boolean | string;
    label?: string;
}

const TextInput: React.FC<TextInputProps> = (props) => {
    return (
        <input
            value={props.value}
            disabled={props.disabled}
            onChange={(e) => props.onChange?.(e.target.value)}
        />
    )
}


export default TextInput
