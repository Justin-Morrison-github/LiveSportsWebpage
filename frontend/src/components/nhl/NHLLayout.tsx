import { Outlet } from "react-router-dom";
import { SubNavBar, type LinkToTab } from "../SubNavBar";

// const tabs: LinkTo[] = [
//     // { text: "Dashboard", to: "/nhl" },
//     { text: "Standings", to: `/nhl/standings/${new Date().getFullYear()}` },
//     { text: "Stats", to: "/nhl/stats" },
//     { text: "Live", to: "/nhl/live" },
// ]

export type Tabs = {
    base: LinkToTab
    others: LinkToTab[]
}

const tabs = {
    base: { text: "NHL", to: `/nhl` },
    others: [
        { text: "Standings", to: `/nhl/standings/${new Date().getFullYear()}` },
        { text: "Stats", to: "/nhl/stats" },
        { text: "Live", to: "/nhl/live" },
    ]
}

export default function NHLLayout() {
    return (
        <div className="p-4">
            <SubNavBar tabs={tabs} />
            <div className="mt-4">
                <Outlet /> {/* renders child routes */}
            </div>
        </div>
    );
}
