import { formatDate, formatTime } from "../mlb/utils/helpers";
import type { Races } from "./F1Types";

const headings = [
    { text: "Round", width: "w-20", getValue: (race: any) => race.round },
    { text: "Race", width: "w-60", getValue: (race: any) => race.raceName },
    { text: "Time", width: "w-24", getValue: (race: any) => formatTime(race.time) },
    { text: "Date", width: "w-40", getValue: (race: any) => formatDate(race.date) },
    { text: "Circuit", width: "w-80", getValue: (race: any) => race.circuitName },
];

type F1RacesGridProps = {
    races: Races
}

export default function F1RacesGrid({ races }: F1RacesGridProps) {
    return (
        <div>
            < div className="flex items-center gap-6 text-lg text-gray-400">
                {
                    headings.map(({ text, width }, index) => (
                        <div key={index} className={`${width} text-left`}>
                            {text}
                        </div>
                    ))
                }
            </div>
            <div className="pt-2">
                <div className="grid ">
                    {
                        races.completed.map((race: any, index: number) => (
                            <div key={index} className="w-full border-t flex items-center gap-6 py-3 border-gray-500 border-opacity-50 hover:bg-white/10 grid-cols-4 text-gray-500 ">
                                {headings.map(({ getValue, width }, colIdx) => (
                                    <div key={colIdx} className={width}>{getValue(race)}</div>
                                ))}
                            </div>
                        ))
                    }
                    <div className="w-full border-t flex items-center gap-6  py-3 border-gray-500 border-opacity-50 hover:bg-blue-500/40 grid-cols-4 bg-blue-500/20">
                        {headings.map(({ getValue, width }, colIdx) => (
                            <div key={colIdx} className={`${width} `}>{getValue(races.scheduled[0])}</div>
                        ))}
                    </div>
                    {
                        races.scheduled.slice(1,).map((race: any, index: number) => (
                            <div key={index} className="w-full border-t flex items-center gap-6  py-3 border-gray-500 border-opacity-50 hover:bg-white/10 grid-cols-4">
                                {headings.map(({ getValue, width }, colIdx) => (
                                    <div key={colIdx} className={width}>{getValue(race)}</div>
                                ))}
                            </div>
                        ))
                    }
                </div>
            </div>
        </div>
    )
}