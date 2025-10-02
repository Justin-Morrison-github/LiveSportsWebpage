import { useEffect, useState } from "react";
import { useFetchF1Races } from "../../hooks/useFetchF1Races";
import SlidingSelector from "../SlidingSelector";
import { TrackImage } from "./F1TrackToImage";
import type { Race, Races } from "./F1Types";


function getListOfRaceNames(races: Races): string[] {
    const names: string[] = []
    for (const race of races.completed) {
        names.push(race.raceName.replace("Grand Prix", "GP"))
    }
    for (const race of races.scheduled) {
        names.push(race.raceName.replace("Grand Prix", "GP"))
    }

    return names
}

export function F1() {
    const raceData: any = useFetchF1Races()
    const [selectedRace, setSelected] = useState<Race | null>(null);
    const [startingIndex, setStartingIndex] = useState<number>(0);

    const races = raceData?.data?.races;
    const jointRaces = races ? [...races.completed, ...races.scheduled] : [];

    // Set selectedRace to the first scheduled race (or next upcoming)
    useEffect(() => {
        if (races && !selectedRace) {
            const nextRace = races.scheduled[0] ?? jointRaces[0] ?? null;
            setSelected(nextRace);
            setStartingIndex(Number(nextRace.round) - 1)
        }
    }, [races, selectedRace, jointRaces]);

    if (raceData?.loading) {
        return <p className="text-gray-500 text-xl">Loading...</p>;
    }

    if (raceData?.error) {
        return <p className="text-red-500">Error</p>;
    }

    if (!races) {
        return <p className="text-red-500">Races not loaded</p>;
    }


    return (
        <div>
            <div className="mb-10">
                <div className="flex flex-col justify-center items-center">
                    {selectedRace && (
                        <SlidingSelector
                            options={getListOfRaceNames(races)}
                            duration={500}
                            initialIndex={startingIndex >= 0 ? startingIndex : 0}
                            onChange={(i) => setSelected(jointRaces[i])}
                        />
                    )}
                </div>
            </div>
            <div>
                <TrackImage track={selectedRace?.circuitId ?? ""} />
            </div>
        </div>
    );
}
