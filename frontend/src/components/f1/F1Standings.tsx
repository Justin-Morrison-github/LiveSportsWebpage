import { useNavigate, useParams } from "react-router-dom"
import { useFetchStandings } from "../../hooks/useFetchStandings";
import { SeasonSelector } from "../SeasonSelector";
import DriverStandings from "./DriverStandings";
import ConstructorStandings from "./ConstructorStandings";
import type { F1StandingType } from "./F1Types";


export default function F1Standings() {
    const { year, standingsType } = useParams<{ year: string, standingsType: F1StandingType }>();
    const standings = useFetchStandings({ type: "f1", year })
    const navigate = useNavigate();

    if (standings?.loading) {
        return <p className="text-gray-500 text-xl">Loading Standings...</p>;
    }

    if (standings?.error) {
        return <p className="text-red-500">Error getting standings</p>;
    }

    return (
        <div className="w-full h-full">
            <SeasonSelector year={year} sport="f1" type="standings" subtype={standingsType} />
            <div className="">
                <div className="flex items-center gap-2 mt-2">
                    <button onClick={() => navigate(`/f1/standings/drivers/${year}`)} className={`flex-1 mx-2 p-2 text-xl ${standingsType === "drivers" ? "border-b text-blue-400" : ""}`}>
                        Drivers
                    </button>
                    <button onClick={() => navigate(`/f1/standings/constructors/${year}`)} className={`flex-1 mx-2 p-2 text-xl ${standingsType === "constructors" ? "border-b text-blue-400" : ""}`}>
                        Constructors
                    </button>
                </div>
            </div>
            <div className="mt-8">
                {
                    standingsType === "drivers" && (
                        <DriverStandings standings={standings} />
                    )
                }
                {
                    standingsType === "constructors" && (
                        <ConstructorStandings standings={standings} />
                    )
                }
            </div>
        </div>
    );
}