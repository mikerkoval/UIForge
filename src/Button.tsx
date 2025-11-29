import React from 'react'

interface ButtonProps {
    children: React.ReactNode;
    variant?: "primary" | "secondary" | "outline";
    size?: "small" | "medium" | "large";
    disabled?: boolean;
    onClick?: () => void;
}

const Button: React.FC<ButtonProps> = ({
    children,
    variant,
    size,
    disabled,
    onClick
}) => {
    return (
        <button
            className={`button ${variant} ${size}`}
            disabled={disabled}
            onClick={onClick}
        >
            {children || 'default'}
        </button>
    )
}


export default Button
