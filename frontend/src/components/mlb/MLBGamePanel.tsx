import type { MLBGameType } from "./MLBTypes";
import BasesLoaded from "../../assets/icons/mlb/Loaded.svg"
import { formatGameDate, getTeamLogo, iconFromOuts } from "./utils/MLB";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import React from "react";




export function MLBGamePanel({ game }: { game: MLBGameType }) {
    const homeTeam = game.teams.home.name;
    const awayTeam = game.teams.away.name;

    const [expanded, setExpanded] = useState(false);
    const [activeTeamSelected, setActiveTeamSelected] = useState(awayTeam);

    const expandGame = () => {
        console.log("clicked");
        setExpanded((prev) => !prev)
        console.log(game);
    }


    const homeTeamLogo = getTeamLogo(homeTeam)
    const awayTeamLogo = getTeamLogo(awayTeam)

    return (
        <div className="border p-2 rounded-md text-lg hover:bg-white/10" onClick={expandGame}>
            <div className="flex items-center gap-6 p-2 text-lg">
                {/* Teams */}
                <div className="flex flex-col gap-1 w-64">
                    <div className="flex items-center gap-2">
                        <img src={awayTeamLogo.href} className="w-8 h-8" alt="" />
                        <span>{awayTeam}</span>
                    </div>
                    <div className="flex items-center gap-2 font-bold">
                        <img src={homeTeamLogo.href} className="w-8 h-8" alt="" />
                        <span>{homeTeam}</span>
                    </div>
                </div>

                {/* Score */}
                <div className="flex flex-col items-center w-16">
                    <span>{game.scores ? game.scores.total.away.runs : "N/A"}</span>
                    <span>{game.scores ? game.scores.total.home.runs : "N/A"}</span>
                </div>

                {/* Status / Live */}
                {game.status === "In Progress" ? (
                    <div className="flex flex-col items-center w-32">
                        <span>{game.live?.inning}</span>
                        <span>
                            Count: {game.live?.count.balls}-{game.live?.count.strikes}
                        </span>
                    </div>
                ) : (
                    <div className="w-32 text-center">{game.status}</div>
                )}

                {/* Bases / Inning */}
                {game.status === "In Progress" && (
                    <div className="flex flex-col items-center w-20">
                        <img src={BasesLoaded} alt="" className="w-10 h-10" />
                        <img src={iconFromOuts(game.live?.count?.outs)} className="w-12" alt="" />

                    </div>
                )}

                {/* Scheduled Date */}
                {game.status === "Scheduled" && (
                    <div className="w-32">{formatGameDate(game.date)}</div>
                )}

                {/* Expand icon (sticks right) */}
                <div className="ml-auto">
                    {expanded ? <ChevronUp size={28} /> : <ChevronDown size={28} />}
                </div>
            </div>

            {expanded && (
                <>
                    <div className="grid grid-cols-2 justify-between mt-4">
                        {/* Team column */}
                        <div className="grid grid-rows-auto">
                            <div className="text-md text-gray-400">Team</div>
                            <div className="w-full h-px border my-2" />
                            <div>{awayTeam}</div>
                            <div>{homeTeam}</div>
                        </div>

                        {/* Scores (innings + totals) */}
                        <div className="grid grid-flow-col auto-cols">
                            {/* Inning columns */}
                            {game.scores.periods.map((inning, index) => (
                                <div className="grid grid-rows-auto" key={index}>
                                    <div className="text-md text-gray-400 text-center">{index + 1}</div>
                                    <div className="w-full h-px border my-2" />
                                    <div className="text-center">{inning.away.runs}</div>
                                    <div className="text-center">{inning.home.runs ?? "x"}</div>
                                </div>
                            ))}

                            {/* Totals (R, H, E) */}
                            {[
                                { label: "R", key: "runs" },
                                { label: "H", key: "hits" },
                                { label: "E", key: "errors" },
                            ].map(({ label, key }) => (
                                <div className="grid grid-rows-auto font-bold" key={label}>
                                    <div className="text-md text-gray-400 text-center">{label}</div>
                                    <div className="w-full h-px border my-2" />
                                    <div className="text-center">
                                        {key === "runs" && game.scores.total.away.runs}
                                        {key === "hits" && game.scores.total.away.hits}
                                        {key === "errors" && game.scores.total.away.errors}
                                    </div>
                                    <div className="text-center">
                                        {key === "runs" && game.scores.total.home.runs}
                                        {key === "hits" && game.scores.total.home.hits}
                                        {key === "errors" && game.scores.total.home.errors}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="w-full border my-2" />

                    <div className="grid grid-cols-2 justify-center mt-8">
                        <MLBGamePanelStatsTeamSelectButton teamName={awayTeam} active={activeTeamSelected === awayTeam} onClick={() => setActiveTeamSelected(awayTeam)} />
                        <MLBGamePanelStatsTeamSelectButton teamName={homeTeam} active={activeTeamSelected === homeTeam} onClick={() => setActiveTeamSelected(homeTeam)} />
                    </div>

                    <MLBGameExpandedPanel roster={activeTeamSelected === awayTeam ? game.rosters.away : game.rosters.home} />
                </>
            )}
        </div>

    )
}

type MLBGamePanelStatsTeamSelectButtonProps = {
    teamName: any
    active: boolean
    onClick: () => void
}
function MLBGamePanelStatsTeamSelectButton({ teamName, active, onClick }: MLBGamePanelStatsTeamSelectButtonProps) {
    return (
        <button className={`pb-3 mx-2 flex gap-2 items-center justify-center ${active ? "text-blue-400 border-b border-blue-400" : "border-b border-gray-400"}`} onClick={(e) => {
            e.stopPropagation();
            onClick?.()
        }}>
            <img src={getTeamLogo(teamName).href} className="w-10" alt="" />

            {teamName}
        </button>
    )
}

type Column<T> = {
    text: string;
    getValue: (row: T) => React.ReactNode;
};

function RosterTable<T>({ title, data, columns, }: {
    title: string; data: T[]; columns: Column<T>[];
}) {
    return (
        <div className="mt-6">
            <div className="font-semibold text-xl">{title}</div>
            <div className="grid grid-cols-[80px_200px_70px_70px_70px_70px_70px_70px_70px_70px_1fr] text-lg">
                {/* headers */}
                {columns.map(({ text }, idx) => (
                    <div key={idx} className="text-gray-400 text-md">
                        {text}
                    </div>
                ))}
                <div className="w-full h-px border my-1 col-span-full" />
                {/* rows */}
                {data.map((row, idx) => (
                    <React.Fragment key={idx}>
                        {columns.map(({ getValue }, colIdx) => (
                            <div key={colIdx}>{getValue(row)}</div>
                        ))}
                    </React.Fragment>
                ))}
            </div>
        </div>
    );
}


const columns = {
    batting: [
        { text: "#", getValue: (p: any) => p.number },
        { text: "Player", getValue: (p: any) => p.name },
        { text: "Pos.", getValue: (p: any) => p.position },
        { text: "AB", getValue: (p: any) => p.stats.batting_at_bats },
        { text: "H", getValue: (p: any) => p.stats.batting_hits },
        { text: "2B", getValue: (p: any) => p.stats.batting_doubles },
        { text: "3B", getValue: (p: any) => p.stats.batting_triples },
        { text: "HR", getValue: (p: any) => p.stats.batting_home_runs },
        { text: "RBI", getValue: (p: any) => p.stats.batting_rbi },
        { text: "R", getValue: (p: any) => p.stats.batting_runs },
        { text: "Summary", getValue: (p: any) => p.stats.batting_summary },
    ],
    pitching: [
        { text: "#", getValue: (p: any) => p.number },
        { text: "Player", getValue: (p: any) => p.name },
        { text: "Pos.", getValue: (p: any) => p.position },
        { text: "IP", getValue: (p: any) => p.stats.pitching_innings_pitched },
        { text: "P", getValue: (p: any) => p.stats.pitching_pitches_thrown },
        { text: "R", getValue: (p: any) => p.stats.pitching_runs },
        { text: "ER", getValue: (p: any) => p.stats.pitching_earned_runs },
        { text: "H", getValue: (p: any) => p.stats.pitching_hits },
        { text: "K", getValue: (p: any) => p.stats.pitching_strikeouts },
        { text: "BB", getValue: (p: any) => p.stats.pitching_base_on_balls },
        { text: "Summary", getValue: (p: any) => p.stats?.pitching_summary },
    ]
}


type MLBGameExpandedPanelProps = {
    roster: any
}

function MLBGameExpandedPanel({ roster }: MLBGameExpandedPanelProps) {
    const batters = roster.filter((p: any) => p.position !== "P");
    const pitchers = roster.filter((p: any) => p.position === "P");

    return (
        <div className="flex flex-col gap-2 px-2 w-full mt-4">
            <RosterTable title="Batting" data={batters} columns={columns.batting} />
            <RosterTable title="Pitching" data={pitchers} columns={columns.pitching} />
        </div>
    );
}