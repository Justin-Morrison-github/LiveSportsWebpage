from contextlib import asynccontextmanager
from pathlib import Path
from enum import StrEnum, auto
import json
import time
from tkinter import Y
import mlbstatsapi
import httpx
from typing import Any, Optional, List, OrderedDict, TypedDict
from fastapi import FastAPI
from datetime import date, datetime, timedelta, timezone

from app.CachePath import CachePath
# import fastf1

# fastf1.Cache.enable_cache('cache')  # creates a folder named "cache"
# session = fastf1.get_session(2023, 'Monaco', 'Q')  # 2023 Monaco GP Qualifying
# session.load()  # Downloads and parses data
# print(session)
# drivers = session.drivers
# print(drivers)

# # Get laps from a driver (e.g., VER = Verstappen)
# laps = session.laps.pick_driver('VER')
# print(laps.head())  # Pandas DataFrame of Verstappen's laps


@asynccontextmanager
async def lifespan(app: FastAPI):
    print("Startup logic here")
    yield
    print("Shutdown logic here")

app = FastAPI(lifespan=lifespan)
SPORTSBLAZE_BASE_URL = "https://api.sportsblaze.com/mlb/v1/"
SPORTSBLAZE_BASE_STANDINGS_URL = "https://api.sportsblaze.com/mlb/v1/standings"
SPORTSBLAZE_DAILY_BOXSCORE_BASE_URL = "https://api.sportsblaze.com/mlb/v1/boxscores/daily"
SPORTSBLAZE_API_KEY = "sbfcllbqehazrkp03257po3"

# mlb = mlbstatsapi.Mlb()
# game = mlb.get_game(662242)
# play_by_play = game.livedata.plays  # type: ignore
# line_score = game.livedata.linescore  # type: ignore
# box_score = game.livedata.boxscore  # type: ignore
# print(play_by_play)
# print(line_score)
# print(box_score)


def load_cache_data(path=Path("./local/cache.json")) -> dict:
    path.parent.mkdir(parents=True, exist_ok=True)

    # Load existing file or initialize empty dict
    if path.exists():
        with open(path, "r", encoding="utf-8") as f:
            try:
                file_data = json.load(f)
            except json.JSONDecodeError:
                file_data = {}
    else:
        file_data = {}

    return file_data


def save_to_cache(cache_path: CachePath, key: Any, data: dict):
    print(f"Save To Cache: {cache_path}/{key}")
    path = Path(f"./local/cache.json")
    file_data = load_cache_data(path)

    current_data = file_data
    for arg in cache_path:
        if arg not in current_data or not isinstance(current_data[arg], dict):
            current_data[arg] = {}
        current_data = current_data[arg]

    # Set the first key to the timestamp (easier to see)
    current_data[key] = data

    # Write back to file
    with open(path, "w", encoding="utf-8") as f:
        json.dump(file_data, f, indent=2)


def get_from_cache(path_args: Any, key: str) -> dict:
    file_data = load_cache_data()

    current_data = file_data
    for arg in path_args:
        if arg not in current_data or not isinstance(current_data[arg], dict):
            return {}
        current_data = current_data[arg]

    return current_data.get(key, {})


async def fetch_daily_mlb_boxscores(
    date: str,
    api_key: str,
    season_type: Optional[List[str]] = None,
    game_ids: Optional[List[str]] = None,
    teams: Optional[List[str]] = None,
    status: Optional[List[str]] = None,
) -> dict:
    """
    Fetch daily MLB boxscores from SportsBlaze.

    Parameters:
        date (str): YYYY-MM-DD
        api_key (str): Your SportsBlaze API key
        season_type (List[str], optional): e.g. ["Regular Season", "Playoffs"]
        game_ids (List[str], optional): game IDs
        teams (List[str], optional): team names or IDs
        status (List[str], optional): game status, e.g. ["Scheduled", "Final"]

    Returns:
        dict: Parsed JSON response
    """
    url = f"{SPORTSBLAZE_DAILY_BOXSCORE_BASE_URL}/{date}.json"

    params = {"key": api_key}

    if season_type:
        params["type"] = ",".join(season_type)
    if game_ids:
        params["id"] = ",".join(game_ids)
    if teams:
        params["team"] = ",".join(teams)
    if status:
        params["status"] = ",".join(status)

    async with httpx.AsyncClient(timeout=10.0) as client:
        response = await client.get(url, params=params)
        response.raise_for_status()
        return response.json()


@app.get("/")
async def root():
    return {"message":  "a"}


async def get_live_mlb_game_codes():
    today_str = date.today().isoformat()  # e.g., "2025-09-12"
    url = f"https://statsapi.mlb.com/api/v1/schedule?sportId=1&startDate={today_str}&endDate={today_str}"
    live_games = []

    async with httpx.AsyncClient(timeout=10.0) as client:
        response = await client.get(url)
        response.raise_for_status()

        for game in response.json()["dates"][0]["games"]:
            if game["status"]["abstractGameState"] == "Live":
                live_games.append({"gamePk": game["gamePk"], "link": game["link"]})

    return {"games": live_games}


async def get_individual_live_mlb_game_info(game_url: str, gamePk: str):
    async with httpx.AsyncClient(timeout=10.0) as client:
        response = await client.get(game_url)
        response.raise_for_status()
        response = response.json()
        teams = response["gameData"]["teams"]
        homeTeam = teams["home"]["teamName"]
        awayTeam = teams["away"]["teamName"]
        return {"home": homeTeam, "away": awayTeam, "gamePK": gamePk, "link": game_url}


async def get_live_mlb_games_info(live_games_codes: dict):
    live_games_info = []

    for game in live_games_codes["games"]:
        link = f"https://statsapi.mlb.com{game["link"]}"
        gamePk = game["gamePk"]
        live_games_info.append(await get_individual_live_mlb_game_info(link, gamePk))

    return {"live_games_info": live_games_info},


@app.get("/mlb/live")
async def get_live_mlb_data():
    game_codes = await get_live_mlb_game_codes()
    live_games_data = await get_live_mlb_games_info(game_codes)
    return live_games_data


@app.get("/mlb")
async def get_mlb_data():
    today_str = date.today().isoformat()  # e.g., "2025-09-12"
    # today_str = "2025-09-12"

    data = await fetch_daily_mlb_boxscores(
        date=today_str,
        api_key=SPORTSBLAZE_API_KEY,
        season_type=["Regular Season"],
        status=["Scheduled", "In Progress", "Final"]
        # status=["In Progress"]
    )

    # print(data)

    return data


async def fetch_mlb_standings(
    api_key: str,
    team: Optional[str] = "",
    division: Optional[str] = "",
    conference: Optional[str] = "",
    year: Optional[int] = 2025
) -> dict:
    """
    Fetch daily MLB boxscores from SportsBlaze.

    Parameters:
        date (str): YYYY-MM-DD
        api_key (str): Your SportsBlaze API key
        season_type (List[str], optional): e.g. ["Regular Season", "Playoffs"]
        game_ids (List[str], optional): game IDs
        teams (List[str], optional): team names or IDs
        status (List[str], optional): game status, e.g. ["Scheduled", "Final"]

    Returns:
        dict: Parsed JSON response
    """
    url = f"{SPORTSBLAZE_BASE_STANDINGS_URL}/{year}.json"
    print(url)

    params = {"key": api_key}

    if team:
        params["team"] = ",".join(team)
    if division:
        params["division"] = ",".join(division)
    if conference:
        params["conference"] = ",".join(conference)

    async with httpx.AsyncClient(timeout=10.0) as client:
        response = await client.get(url, params=params)
        response.raise_for_status()
        return response.json()


@app.get("/mlb/standings/{year}")
async def get_mlb_standings(year: int):
    data = await fetch_mlb_standings(
        api_key=SPORTSBLAZE_API_KEY,
        year=year)

    print(data)

    return data


async def fetch_nhl_standings(
    year: Optional[int] = 2025
) -> dict:

    url = f"https://api-web.nhle.com/v1/standings/now"
    print(url)

    async with httpx.AsyncClient(timeout=10.0, follow_redirects=True) as client:
        response = await client.get(url)
        response.raise_for_status()
        return response.json()


@app.get("/nhl/standings/{year}")
async def get_nhl_standings(year: int):
    data = await fetch_nhl_standings(year=year)
    print(data)

    return data


# @app.get("/mlb/stats/{player}")
# async def get_mlb_standings(player: Any):
#     data = await fetch_mlb_player_stats(
#         api_key=SPORTSBLAZE_API_KEY,
#         player=player)

#     return data

class F1Standing(StrEnum):
    DRIVER = "driverStandings"
    CONSTRUCTOR = "constructorStandings"


async def fetch_f1_standings(
        type: F1Standing,
    year: Optional[str] = "2025"
) -> dict:
    url = f"https://api.jolpi.ca/ergast/f1/{year}/{type}/"
    print(url)

    async with httpx.AsyncClient(timeout=10.0, follow_redirects=True) as client:
        response = await client.get(url)
        response.raise_for_status()
        return response.json()


@app.get("/f1/standings/{year}")
async def get_f1_standings(year: str):
    cached_data = get_from_cache(CachePath.F1 / CachePath.STANDINGS, key=year)
    timestamp = cached_data.get("timestamp")

    if cached_data and timestamp and (datetime.now() - datetime.fromisoformat(timestamp)) < timedelta(days=1):
        print("In cache")
        return cached_data

    print("Fetching from API")
    driver_data = await fetch_f1_standings(F1Standing.DRIVER, year=year)
    constructor_data = await fetch_f1_standings(F1Standing.CONSTRUCTOR, year=year)
    data = {"timestamp": datetime.now().isoformat(), "driver": driver_data, "constructor": constructor_data}
    save_to_cache(CachePath.F1 / CachePath.STANDINGS, key=year, data=data)
    return data


async def fetch_f1_driver_results(
    year: Optional[str] = "current",
    driver: str = "piastri"
) -> dict:

    url = f"https://api.jolpi.ca/ergast/f1/{year}/drivers/{driver}/results.json"
    print(url)

    async with httpx.AsyncClient(timeout=10.0, follow_redirects=True) as client:
        response = await client.get(url)
        response.raise_for_status()
        return response.json()["MRData"]


def extract_race_data(race: dict):
    # print(race)
    result: dict = race["Results"][0]
    return {
        "round": race.get("round"),
        "raceName": race.get("raceName"),
        # "circuitId": race["Circuit"].get("circuitId"),
        # "circuitName": race["Circuit"].get("circuitName"),
        "location": race["Circuit"].get("Location"),
        "date": race.get("date"),
        "time": race.get("time"),
        "Results": {
            "position": result.get("position"),
            "points": result.get("points"),
            # "Constructor": result.get("Constructor"),
            "grid": result.get("grid"),
            "laps": result.get("laps"),
            "status": result.get("status"),
            "Time": result.get("Time"),
            # "FastestLap": result.get("FastestLap"),
        }
    }


class DriverType(TypedDict):
    driverId: str


@app.get("/f1/{year}/{driver}")
async def get_driver_results(year: str = "current", driver: str = "piastri"):
    cached_data = get_from_cache(CachePath.F1 / CachePath.DRIVERS, key=driver)
    if cached_data:
        print("In cache")
        return cached_data

    # If not in cache, make API call
    driver_data = await fetch_f1_driver_results(year=year, driver=driver)

    Driver: DriverType = next(
        (race["Results"][0].get("Driver") for race in driver_data["RaceTable"]["Races"] if race.get("Results")),
        {}
    )  # type: ignore
    Constructor = next(
        (race["Results"][0].get("Constructor") for race in driver_data["RaceTable"]["Races"] if race.get("Results")),
        None
    )
    races = [extract_race_data(race) for race in driver_data["RaceTable"]["Races"]]

    data_I_care_about = {
        "url": driver_data.get("url"),
        "series": driver_data.get("series"),
        "total": driver_data.get("total"),
        "Driver": Driver,
        "Constructor": Constructor,
        "season": driver_data["RaceTable"].get("season"),
        "Races": races
    }
    save_to_cache(CachePath.F1 / CachePath.DRIVERS, key=Driver["driverId"], data=data_I_care_about)
    return data_I_care_about


@app.get("/f1/drivers/{driver}")
async def get_driver(year: str = "current", driver: str = "piastri"):
    cached_data = get_from_cache(CachePath.F1 / CachePath.DRIVERS, key=driver)
    if cached_data:
        print("In cache")
        return cached_data

    # If not in cache, make API call
    driver_data = await fetch_f1_driver_results(year=year, driver=driver)

    Driver: DriverType = next(
        (race["Results"][0].get("Driver") for race in driver_data["RaceTable"]["Races"] if race.get("Results")),
        {}
    )  # type: ignore
    Constructor = next(
        (race["Results"][0].get("Constructor") for race in driver_data["RaceTable"]["Races"] if race.get("Results")),
        None
    )
    races = [extract_race_data(race) for race in driver_data["RaceTable"]["Races"]]

    data_I_care_about = {
        "url": driver_data.get("url"),
        "series": driver_data.get("series"),
        "total": driver_data.get("total"),
        "Driver": Driver,
        "Constructor": Constructor,
        "season": driver_data["RaceTable"].get("season"),
        "Races": races
    }
    save_to_cache(CachePath.F1 / CachePath.DRIVERS, key=Driver["driverId"], data=data_I_care_about)
    return data_I_care_about


def extract_race_info(race: dict):
    race_date = race.get("date")
    race_time = race.get("time")

    # Combine into one string
    event_str = f"{race_date}T{race_time}"  # "2025-03-16T04:00:00Z"

    # Parse as UTC datetime
    event_dt = datetime.strptime(event_str, "%Y-%m-%dT%H:%M:%SZ")
    event_dt = event_dt.replace(tzinfo=timezone.utc)

    # Current time in UTC
    now = datetime.now(timezone.utc)

    return {
        "round": race.get("round"),
        "raceName": race.get("raceName"),
        "completed": event_dt < now,
        "circuitId": race["Circuit"].get("circuitId"),
        "circuitName": race["Circuit"].get("circuitName"),
        "location": race["Circuit"].get("Location"),
        "date": race_date,
        "time": race_time,
        "FirstPractice": race.get("FirstPractice"),
        "SecondPractice": race.get("SecondPractice"),
        "ThirdPractice": race.get("ThirdPractice"),
        "Qualifying": race.get("Qualifying"),
    }


async def fetch_f1_races(
    year: Optional[str] = "current",
) -> dict:

    url = f"https://api.jolpi.ca/ergast/f1/{year}/races"
    print(url)

    async with httpx.AsyncClient(timeout=10.0, follow_redirects=True) as client:
        response = await client.get(url)
        response.raise_for_status()
        return response.json()["MRData"]


@app.get("/f1")
async def get_races(year: str = "current"):
    races_dict = await fetch_f1_races(year=year)
    scheduled_races = []
    completed_races = []
    for race in races_dict["RaceTable"]["Races"]:
        race = extract_race_info(race)
        completed = race["completed"]
        completed_races.append(race) if completed else scheduled_races.append(race)
    # races = [extract_race_info(race) for race in races_dict["RaceTable"]["Races"]]

    my_race_data = {"season": races_dict["RaceTable"]["season"], "races": {
        "completed": completed_races, "scheduled": scheduled_races}}
    return my_race_data
