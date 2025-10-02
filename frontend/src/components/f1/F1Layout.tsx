import { Outlet } from "react-router-dom";
import { SubNavBar } from "../SubNavBar";
import type { Tabs } from "../nhl/NHLLayout";

const tabs: Tabs = {
    base: { text: "F1", to: "/f1" },
    others: [
        { text: "Standings", to: `/f1/standings/drivers/${new Date().getFullYear()}`, active: "/f1/standings" },
        { text: "Stats", to: "/f1/stats" },
        { text: "Live", to: "/f1/live" },
    ]
}

export default function F1Layout() {
    return (
        <div className="p-4">
            <SubNavBar tabs={tabs} />
            <div className="mt-4">
                <Outlet /> {/* renders child routes */}
            </div>
        </div>
    );
}
