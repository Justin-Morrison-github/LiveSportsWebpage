import { useEffect, useState } from "react"
import { fetchLive } from "../../utils/fetchUtils";

export default function MLBLivePage() {

    const [liveGames, setLiveGames] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);

        fetchLive({
            type: "mlb",
            setState: setLiveGames,
            setLoading
        })
    }, []);

    if (loading) {
        return <p className="text-gray-500 text-xl">Loading Standings...</p>;
    }

    if (liveGames === null) {
        return <p className="text-red-500">Error getting live games</p>;
    }



    return (
        <div>
            MLBLivePage
        </div>
    )
}

/*
{
    "gamePk": 776270,
    "gameGuid": "6b4372c1-6793-4d2c-940a-fe08809fb4b3",
    "link": "/api/v1.1/game/776270/feed/live",
    "gameType": "R",
    "season": "2025",
    "gameDate": "2025-09-18T19:10:00Z",
    "officialDate": "2025-09-18",
    "status": {
        "abstractGameState": "Live",
        "codedGameState": "I",
        "detailedState": "In Progress",
        "statusCode": "I",
        "startTimeTBD": false,
        "abstractGameCode": "L"
    },
    "teams": {
        "away": {
            "leagueRecord": {
                "wins": 72,
                "losses": 80,
                "pct": ".474"
            },
            "score": 9,
            "team": {
                "id": 146,
                "name": "Miami Marlins",
                "link": "/api/v1/teams/146"
            },
            "splitSquad": false,
            "seriesNumber": 49
        },
        "home": {
            "leagueRecord": {
                "wins": 41,
                "losses": 111,
                "pct": ".270"
            },
            "score": 5,
            "team": {
                "id": 115,
                "name": "Colorado Rockies",
                "link": "/api/v1/teams/115"
            },
            "splitSquad": false,
            "seriesNumber": 49
        }
    },
    "venue": {
        "id": 19,
        "name": "Coors Field",
        "link": "/api/v1/venues/19"
    },
    "content": {
        "link": "/api/v1/game/776270/content"
    },
    "gameNumber": 1,
    "publicFacing": true,
    "doubleHeader": "N",
    "gamedayType": "P",
    "tiebreaker": "N",
    "calendarEventID": "14-776270-2025-09-18",
    "seasonDisplay": "2025",
    "dayNight": "day",
    "scheduledInnings": 9,
    "reverseHomeAwayStatus": false,
    "inningBreakLength": 120,
    "gamesInSeries": 3,
    "seriesGameNumber": 3,
    "seriesDescription": "Regular Season",
    "recordSource": "S",
    "ifNecessary": "N",
    "ifNecessaryDescription": "Normal Game"
}
    */