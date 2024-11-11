import React, { FunctionComponent } from 'react';
import { useRouter } from 'next/router';
import styles from './pink_button.module.css';

type ButtonProps = {
    className?: string;
    onClick?: () => void;
    label: string;
    navigateTo?: string; // Optional URL to navigate to
    type?: "button" | "submit"; // Default to "button"
};

const PinkButton: FunctionComponent<ButtonProps> = ({ 
    className = "", 
    onClick, 
    label, 
    navigateTo, 
    type = "button" 
}) => {
    const router = useRouter();

    const handleClick = () => {
        if (navigateTo) {
            router.push(navigateTo);
        } else if (onClick) {
            onClick();
        }
    };

    return (
        <button
            type={type}
            className={`${styles.closeButton} ${className}`}
            onClick={type === "button" ? handleClick : undefined} // Only handle click if it's not a form submit
        >
            {label}
        </button>
    );
};

export default PinkButton;