import { useLocation } from "react-router-dom";
import { SubNavBarButton } from "./SubNavBarButton";
import type { Tabs } from "./nhl/NHLLayout";

export type LinkToTab = {
    text: string
    to: string
    active?: string
}

type SubNavBarProps = { tabs: Tabs }

export function SubNavBar({ tabs }: SubNavBarProps) {
    const location = useLocation();

    return (
        <div className="w-full flex gap-8 items-center pb-4">
            <SubNavBarButton To={tabs.base.to} className="text-2xl" active={location.pathname === (tabs.base.active ?? tabs.base.to)}>
                {tabs.base.text}
            </SubNavBarButton>
            <div className="h-6 border w-px" />
            {tabs.others.map((tab, index) => (
                <SubNavBarButton To={tab.to} key={index}
                    active={
                        tab.active
                            ? location.pathname.startsWith(tab.active) // partial match
                            : location.pathname === tab.to // exact match
                    }>
                    {tab.text}
                </SubNavBarButton>
            ))}
        </div >
    )
}



