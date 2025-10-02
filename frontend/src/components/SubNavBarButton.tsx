import { useNavigate } from "react-router-dom";
import type { TailwindClassName } from "../types/types";
type SubNavBarButtonProps = {
    children?: React.ReactNode,
    className?: TailwindClassName,
    onClick?: any,
    To: string,
    active?: boolean
}
export function SubNavBarButton({ children, className, onClick, To, active }: SubNavBarButtonProps) {
    const navigate = useNavigate();
    return (
        <button className={`${className ?? ""} h-8 text-xl transition-colors ${active ? "text-blue-400 border-b border-blue-400" : "text-gray-300 hover:text-white"}`} onClick={() => {
            onClick?.();
            navigate(To)
        }}>
            {children}
        </button>
    )
}
