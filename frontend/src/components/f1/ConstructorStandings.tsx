import type { ConstructorStanding, F1StandingsResponse } from "./F1Types";
import React from "react";

export const headings = [
    { text: "Pos", width: "w-12", getValue: (constructor: ConstructorStanding) => constructor.positionText },
    { text: "Team", width: "w-60", getValue: (constructor: ConstructorStanding) => constructor.Constructor.name },
    { text: "Points", width: "w-16", getValue: (constructor: ConstructorStanding) => constructor.points },
    { text: "Wins", width: "w-16", getValue: (constructor: ConstructorStanding) => constructor.wins },
];


type ConstructorStandingsProps = {
    standings: F1StandingsResponse
}

export default function ConstructorStandings({ standings }: ConstructorStandingsProps) {
    console.log(standings);

    const constructorStandings: ConstructorStanding[] = standings.data.constructor.MRData.StandingsTable.StandingsLists.at(0)?.ConstructorStandings ?? [];

    if (standings?.loading) {
        return <p className="text-gray-500 text-xl">Loading Standings...</p>;
    }

    if (standings?.error) {
        return <p className="text-red-500">Error getting standings</p>;
    }

    return (
        <div className="w-full h-full">
            < div className="flex items-center gap-6 px-2 text-lg text-gray-400 text-md">
                {
                    headings.map(({ text, width }, index) => (
                        <div key={index} className={`${width} text-left`}>
                            {text}
                        </div>
                    ))

                }
            </div>
            {constructorStandings.map(
                (DriverStanding: ConstructorStanding, index: number) => (
                    <div className="border-gray-500  border-opacity-50" key={index}>
                        <React.Fragment key={index}>
                            < button className="w-full border-t flex items-center gap-6 p-2 py-3 text-xl border-gray-500 border-opacity-50 hover:bg-white/10">
                                {headings.map(({ width, getValue }, index) => (
                                    <div key={index} className={`${width} text-left`}
                                    >
                                        {getValue(DriverStanding)}
                                    </div>
                                ))}
                            </button >
                        </React.Fragment>
                    </div>
                )
            )}
        </div>
    )
}
