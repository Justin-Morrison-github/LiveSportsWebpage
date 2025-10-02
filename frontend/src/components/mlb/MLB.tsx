
import { useEffect, useState } from "react";
import { MLBGamePanel } from "./MLBGamePanel";
import type { MLBGameType } from "./MLBTypes";



export default function MLB() {
    const [games, setGames] = useState<MLBGameType[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchGames() {
            try {
                const res = await fetch("/api/mlb");
                const data = await res.json();

                // SportsBlaze response format depends on API, adjust mapping if needed
                setGames(data.games || []);
            } catch (err) {
                console.error("Failed to fetch MLB games:", err);
            } finally {
                setLoading(false);
            }
        }

        fetchGames();
    }, []);

    if (loading) {
        return <p className="text-gray-500">Loading games...</p>;
    }

    if (games.length === 0) {
        return <p className="text-red-500">No games today</p>;
    }

    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">MLB Games Today</h1>
            <div className="flex flex-col gap-2">

                {games.map((game, index) => (
                    <MLBGamePanel game={game} key={index} />
                ))}
            </div>
        </div>
    );
}



// src/pages/mlb/StatsPage.tsx
export function StatsPage() {
    return <div>MLB Stats</div>;
}

// src/pages/mlb/LivePage.tsx
export function LivePage() {
    return <div>MLB Live Games</div>;
}