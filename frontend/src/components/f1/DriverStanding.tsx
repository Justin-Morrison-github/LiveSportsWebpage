import type { DriverStandingType } from "./F1Types";
import iso from "iso-3166-1";

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

function iso3166Wrapper(country: string) {
    if (["USA", "UK"].includes(country)) {
        return country
    }
    return iso.whereCountry(country)?.alpha3
}


type DriverStandingProps = {
    driverStanding: DriverStandingType;
    selected: boolean;
    onClick: () => void;
    driverResults: any;
    loading: boolean;
    error: Error | null;
};

export default function DriverStanding({
    driverStanding,
    selected,
    onClick,
    driverResults,
    loading,
    error,
}: DriverStandingProps) {

    const numRaces = driverResults?.total ?? 0;

    return (
        <div className="hover:bg-white/10">
            <button
                onClick={onClick}
                className="w-full border-t flex items-center gap-6 p-2 py-2 text-lg border-gray-500 border-opacity-50"
            >
                <div className="w-12 text-left">{driverStanding.positionText}</div>
                <div className="w-60 text-left">
                    {driverStanding.Driver.givenName} {driverStanding.Driver.familyName}
                </div>
                <div className="w-16 text-left">{driverStanding.points}</div>
                <div className="w-16 text-left">{driverStanding.wins}</div>
            </button>

            {selected && (
                <div className="pl-4 pt-2 pb-0">
                    <div className="grid gap-4 text-md" style={{ gridTemplateColumns: `repeat(${numRaces + 1},40px)` }}>
                        <div className="row-span-3 grid place-items-center h-[92px]">
                            Races
                        </div>

                        {
                            range(numRaces).map((index) => {
                                const race = driverResults.Races[index]
                                const pos = race.Results.position
                                const color = pos === "1" ? "bg-[#FFD700]/50" : pos === "2" ? "bg-[#C0C0C0]/50" : pos === "3" ? "bg-[#CD7F32]/50" : "";
                                return (
                                    <div className="flex flex-col gap-1 items-center" key={index}>
                                        <div className="text-md">
                                            {race.round}
                                        </div>
                                        <div className="relative inline-block group">
                                            <div
                                                className={`w-10 h-10 border border-gray-400 flex items-center justify-center text-sm ${color}`}
                                            >
                                                {pos}
                                            </div>
                                            <div className="absolute bottom-[-88px] left-0 flex flex-col mb-1 w-max  px-2 py-1 bg-black text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                                                <div>
                                                    {race.raceName}
                                                </div>
                                                <div>
                                                    {race.date}
                                                </div>
                                                <div>
                                                    Start: {race.Results.grid} {race.Results.status === "Finished" ? `Finish: ${race.Results.position}` : race.Results.status}
                                                </div>
                                                <div>
                                                    Points: {race.Results.points}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="text-sm">
                                            {iso3166Wrapper(race.location.country)}
                                        </div>

                                    </div>
                                )
                            })
                        }
                    </div>
                    <div className={`${loading ? "" : "text-transparent"}`}>Loading results...</div>
                    {error && <div>Error fetching results: {error.message}</div>}
                    {/* {driverResults && <pre>{JSON.stringify(driverResults, null, 2)}</pre>} */}
                </div>
            )}
        </div>
    );
}
