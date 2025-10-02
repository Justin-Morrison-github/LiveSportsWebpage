import type { TailwindClassName } from "./types/types"
import { useLocation, useNavigate } from "react-router-dom";

const tabs = [
    { text: "Home", To: "/home" },
    { text: "F1", To: "/f1" },
    { text: "MLB", To: "/mlb" },
    { text: "NHL", To: "/nhl" },
]
export default function NavBar() {
    const location = useLocation()
    return (
        <div className="flex items-center px-4 text-2xl font-semibold" style={{ backgroundColor: "#242424" }}>
            <div>
                Sports
            </div>
            <div className="w-full flex gap-8 items-center justify-center p-4">
                {tabs.map((tab, index) => (
                    <NavBarButton To={tab.To} key={index} active={location.pathname.includes(tab.To)}>
                        {tab.text}
                    </NavBarButton>
                ))}
            </div >

        </div>
    )
}

export function NavBarButton({ children, className, onClick, To, active }: { children?: React.ReactNode, className?: TailwindClassName, onClick?: any, To: string, active: boolean }) {
    const navigate = useNavigate();
    return (
        <button className={`${className} h-10 text-xl ${active ? "text-blue-400" : ""}`} onClick={() => {
            onClick?.();
            navigate(To)
        }}>
            {children}
        </button>
    )
}