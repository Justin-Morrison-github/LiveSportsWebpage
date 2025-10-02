import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { fetchStandings } from "../../utils/fetchUtils";
import { SeasonSelector } from "../SeasonSelector";
import type { NHLConference, NHLStandingResponse, NHLTeamStanding, SortedNHLStandings } from "./NHLTypes";
import React from "react";



const headings = [
    { text: "Team", width: "w-52", getValue: (team: NHLTeamStanding) => team.teamName.default },
    { text: "GP", width: "w-12", getValue: (team: NHLTeamStanding) => team.gamesPlayed },
    { text: "W", width: "w-8", getValue: (team: NHLTeamStanding) => team.wins },
    { text: "L", width: "w-8", getValue: (team: NHLTeamStanding) => team.losses },
    { text: "PTS", width: "w-8", getValue: (team: NHLTeamStanding) => team.points },
    { text: "PCT", width: "w-12", getValue: (team: NHLTeamStanding) => team.winPctg.toFixed(3) },
    { text: "Streak", width: "w-16", getValue: (team: NHLTeamStanding) => `${team.streakCode}${team.streakCount}` },
];


export default function NHLStandings() {

    const { year } = useParams<{ year: string }>();

    const [standings, setStandings] = useState<SortedNHLStandings | null>(null);
    const [loading, setLoading] = useState(true);

    const [activeConference, setActiveConference] = useState<NHLConference>("Eastern");

    useEffect(() => {
        setLoading(true);

        if (year) {
            fetchStandings({
                type: "nhl",
                year,
                preStoreFunction: sortNHLStandings,
                setState: setStandings,
                setLoading
            })
        }
    }, [year]);


    return (
        <div className="w-full h-full">
            <SeasonSelector year={year} type="nhl" />
            <div className="">
                <div className="flex items-center gap-2 mt-2">
                    <button onClick={() => setActiveConference("Eastern")} className={`flex-1 mx-2 p-2 text-xl ${activeConference === "Eastern" ? "border-b text-blue-400" : ""}`}>
                        Eastern Conference
                    </button>
                    <button onClick={() => setActiveConference("Western")} className={`flex-1 mx-2 p-2 text-xl ${activeConference === "Western" ? "border-b text-blue-400" : ""}`}>
                        Western Conference
                    </button>
                </div>

                {standings?.standings && standings.standings[activeConference] &&
                    Object.entries(standings.standings[activeConference]).map(([divisionName, teams]) => (
                        <div key={divisionName} className="my-4 mb-6">
                            <div className="text-2xl font-semibold p-2">{divisionName}</div>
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
                                                <img src={team.teamLogo} className="w-8 h-8" alt="" />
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


                {/* {standings?.standings.map((standing, index) => (
                    <div key={index} className="my-4 mb-6">
                        <div className="text-2xl font-semibold p-2">{activeConference} {index}</div>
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
                            < button className="w-full flex items-center gap-6 p-2 py-3 text-xl border-gray-500 border-y border-opacity-50 hover:bg-white/10">
                                <div className="flex items-center w-8">
                                    <img src={standing.teamLogo} className="w-8 h-8" alt="" />
                                </div>
                                {headings.map(({ text, width, getValue }, index) => (
                                    <div key={index} className={`${width} ${text === "Team" ? "text-left" : "text-center"}`}>
                                        {getValue(standing)}
                                    </div>
                                ))}
                            </button >
                        </div>
                    </div>
                ))} */}
            </div>
        </div>

    )
}





export function sortNHLStandings(standingResponse: NHLStandingResponse) {
    if (!standingResponse || !standingResponse.standings) return null;

    let sortedStandings: SortedNHLStandings = {
        standingsDateTimeUtc: standingResponse.standingsDateTimeUtc,
        wildCardIndicator: standingResponse.wildCardIndicator,
        standings: {
            Eastern: {
                Atlantic: [],
                Metropolitan: [],
            },
            Western: {
                Central: [],
                Pacific: [],
            }
        }
    };

    standingResponse.standings.forEach(team => {
        const { conferenceName, divisionName, divisionSequence } = team;
        const teamWithSeq = { ...team, divisionSequence };

        if (conferenceName === "Eastern") {
            if (divisionName.includes("Atlantic")) {
                sortedStandings.standings.Eastern.Atlantic.push(teamWithSeq);
            } else if (divisionName.includes("Metropolitan")) {
                sortedStandings.standings.Eastern.Metropolitan.push(teamWithSeq);
            }
        } else if (conferenceName === "Western") {
            if (divisionName.includes("Pacific")) {
                sortedStandings.standings.Western.Pacific.push(teamWithSeq);
            } else if (divisionName.includes("Central")) {
                sortedStandings.standings.Western.Central.push(teamWithSeq);
            }
        }
    });

    // Sort each divisionName by Division sequence (low → high)
    const sortBySeq = (a: any, b: any) => a.divisionSequence - b.divisionSequence;

    sortedStandings.standings.Eastern.Atlantic.sort(sortBySeq);
    sortedStandings.standings.Eastern.Metropolitan.sort(sortBySeq);

    sortedStandings.standings.Western.Pacific.sort(sortBySeq);
    sortedStandings.standings.Western.Central.sort(sortBySeq);

    console.log({ sortedStandings });


    return sortedStandings;
}