import { useState, useEffect } from "react";
import type { Conference, MLBStandings, MLBTeamStanding, SortedMLBStandings } from "./MLBTypes";
import { sortStandings, getTeamLogo } from "./utils/MLB";
import React from "react";
import { useParams } from "react-router-dom";
import { fetchStandings } from "../../utils/fetchUtils";
import { SeasonSelector } from "../SeasonSelector";

const headings = [
    { text: "Team", width: "w-52", getValue: (team: MLBTeamStanding) => team.name },
    { text: "W", width: "w-8", getValue: (team: MLBTeamStanding) => team.records[0]?.wins ?? 0 },
    { text: "L", width: "w-8", getValue: (team: MLBTeamStanding) => team.records[0]?.losses ?? 0 },
    { text: "GP", width: "w-12", getValue: (team: MLBTeamStanding) => team.records[0]?.games ?? 0 },
    { text: "PCT", width: "w-12", getValue: (team: MLBTeamStanding) => team.records[0]?.pct ?? 0 },
    { text: "Streak", width: "w-16", getValue: (team: MLBTeamStanding) => team.streak?.code ?? "" },
];

export default function MLBStandings() {
    const { year } = useParams<{ year: string }>();

    const [standings, setStandings] = useState<SortedMLBStandings | null>(null);
    const [loading, setLoading] = useState(true);

    const [activeConference, setActiveConference] = useState<Conference>("AL");

    useEffect(() => {
        setLoading(true);

        if (year) {
            fetchStandings({
                type: "mlb",
                year,
                setState: setStandings,
                preStoreFunction: sortStandings,
                setLoading
            })
        }
    }, [year]);


    if (loading) {
        return <p className="text-gray-500 text-xl">Loading Standings...</p>;
    }

    if (standings === null) {
        return <p className="text-red-500">Error getting standings</p>;
    }

    return (
        <div className="w-full h-full">
            <SeasonSelector year={year} type="mlb" />
            <div className="">
                <div className="flex items-center gap-2 mt-2">
                    <button onClick={() => setActiveConference("AL")} className={`flex-1 mx-2 p-2 text-xl ${activeConference === "AL" ? "border-b text-blue-400" : ""}`}>
                        American League
                    </button>
                    <button onClick={() => setActiveConference("NL")} className={`flex-1 mx-2 p-2 text-xl ${activeConference === "NL" ? "border-b text-blue-400" : ""}`}>
                        National Leagure
                    </button>
                </div>

                {standings && standings[activeConference] &&
                    Object.entries(standings[activeConference]).map(([divisionName, teams]) => (
                        <div key={divisionName} className="my-4 mb-6">
                            <div className="text-2xl font-semibold p-2">{activeConference} {divisionName}</div>
                            < div className="flex items-center gap-6 px-2 text-lg text-gray-400 text-md">
                                {
                                    headings.map(({ text, width }, index) => (
                                        <div key={index} className={`${text === "Team" ? "w-[264px]" : `text-center ${width}`}`}>
                                            {text}
                                        </div>
                                    ))

                                }
                            </div>
                            <div className="border-gray-500 border-y border-opacity-50">
                                {teams.map((team: any, index: number) => (
                                    <React.Fragment key={index}>
                                        < button className="w-full flex items-center gap-6 p-2 py-3 text-xl border-gray-500 border-y border-opacity-50 hover:bg-white/10">
                                            <div className="flex items-center w-8">
                                                <img src={getTeamLogo(team.name).href} className="w-8 h-8" alt="" />
                                            </div>
                                            {headings.map(({ text, width, getValue }, index) => (
                                                <div key={index} className={`${width} ${text === "Team" ? "text-left" : "text-center"}`}>
                                                    {getValue(team)}
                                                </div>
                                            ))}
                                        </button >
                                    </React.Fragment>
                                ))}
                            </div>
                        </div>
                    ))}
            </div>
        </div>

    )
}