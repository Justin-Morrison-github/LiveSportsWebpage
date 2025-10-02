import { useNavigate } from "react-router-dom";
import type { Sport } from "../types/types";
import type { F1StandingType } from "./f1/F1Types";

const seasons = [2025, 2024, 2023, 2022];

export type PageType = "standings" | "stats" | "live"
export type SubPageType = F1StandingType

type SeasonSelectorProps = {
    sport: Sport,
    type: PageType,
    subtype: SubPageType | undefined,
    year: string | undefined
}

export function SeasonSelector({ sport, type, subtype, year }: SeasonSelectorProps) {
    const navigate = useNavigate();

    return (
        <div className="relative flex w-fit items-center gap-2 bg-gray-800 text-white rounded-md px-3 py-2 cursor-pointer ">
            <div className="font-semibold text-xl">Season:</div>

            <select
                value={year}
                onChange={(e) => {
                    if (subtype) {
                        navigate(`/${sport}/${type}/${subtype}/${e.target.value}`)
                    }
                    else {
                        navigate(`/${sport}/${type}/${e.target.value}`)
                    }
                }}
                className="bg-transparent pr-2 text-xl text-white font-medium focus:outline-none cursor-pointer"
            >
                {seasons.map((y) => (
                    <option key={y} value={y} className="bg-gray-800 text-white rounded-md px-3 py-2">
                        {y}
                    </option>
                ))}
            </select>

        </div>
    );
}