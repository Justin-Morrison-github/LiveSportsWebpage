import React from "react";

type SelectorButtonProps = {
    isSelected?: boolean;
    onClick: () => void;
    children: React.ReactNode;
};

const SelectorButton = React.forwardRef<HTMLButtonElement, SelectorButtonProps>(
    ({ isSelected, onClick, children }, ref) => {
        return (
            <button
                ref={ref}
                tabIndex={-1}
                onClick={onClick}
                className={`h-10 whitespace-nowrap px-4 py-1 rounded-lg transform transition-all duration-200 select-none ${isSelected
                    ? "text-xl font-semibold shadow-md border-b-2 border-blue-500"
                    : "text-md opacity-70"
                    }`}
            >
                {children}
            </button>
        );
    }
);

export default SelectorButton;
