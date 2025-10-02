import type { DriverStandingType, F1StandingsResponse } from "./F1Types";
import DriverStanding from "./DriverStanding";
import { useFetchF1DriverResults } from "../../hooks/useFetchF1DriverResults";
import { useParams } from "react-router-dom";
import { useState } from "react";

export const headings = [
    { text: "Pos", width: "w-12", getValue: (driver: DriverStandingType) => driver.positionText },
    { text: "Driver", width: "w-60", getValue: (driver: DriverStandingType) => `${driver.Driver.givenName} ${driver.Driver.familyName}` },
    { text: "Points", width: "w-16", getValue: (driver: DriverStandingType) => driver.points },
    { text: "Wins", width: "w-16", getValue: (driver: DriverStandingType) => driver.wins },
];


export default function DriverStandings({ standings }: { standings: F1StandingsResponse }) {
    const { year } = useParams<{ year: string }>();

    const driverStandings: DriverStandingType[] = standings?.data.driver.MRData.StandingsTable.StandingsLists.at(0)?.DriverStandings || [];
    const [selectedDriverId, setSelectedDriverId] = useState<string | null>(null);

    const { data: driverResults, loading, error } = useFetchF1DriverResults({
        driver: selectedDriverId || undefined, // only fetch for selected driver
        year,
    });

    const handleRowClick = (driverId: string) => {
        setSelectedDriverId((prev: any) => (prev === driverId ? null : driverId));
    };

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
            {driverStandings.map(
                (driverStanding: DriverStandingType) => (
                    <DriverStanding
                        key={driverStanding.Driver.driverId}
                        driverStanding={driverStanding}
                        selected={selectedDriverId === driverStanding.Driver.driverId}
                        onClick={() => handleRowClick(driverStanding.Driver.driverId)}
                        driverResults={driverResults}
                        loading={loading}
                        error={error}
                    />
                )
            )}
        </div>
    )
}