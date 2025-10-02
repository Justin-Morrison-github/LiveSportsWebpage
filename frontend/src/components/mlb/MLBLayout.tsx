import { Outlet } from "react-router-dom";
import { SubNavBar } from "../SubNavBar";
import type { Tabs } from "../nhl/NHLLayout";

const tabs: Tabs = {
    base: { text: "MLB", to: "/mlb" },
    others: [
        { text: "Standings", to: `/mlb/standings/${new Date().getFullYear()}` },
        { text: "Stats", to: "/mlb/stats" },
        { text: "Live", to: "/mlb/live" },
    ]
}

export default function MLBLayout() {
    return (
        <div className="p-4">
            <SubNavBar tabs={tabs} />
            <div className="mt-4">
                <Outlet /> {/* renders child routes */}
            </div>
        </div>
    );
}
