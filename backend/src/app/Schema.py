from typing import Dict, TypedDict


class DriverData(TypedDict):
    points: int
    team: str


class F1DriverResult(TypedDict):
    round: int
    location: str
    position: int
    points: int


class F1DriverData(TypedDict):
    points: int
    team: str
    results: list[F1DriverResult]


class F1TeamData(TypedDict):
    points: int
    team: str


class F1Data(TypedDict):
    drivers: list[F1DriverData]
    constructors: list[F1TeamData]


class MLBData(TypedDict):
    pass


class NHLData(TypedDict):
    pass


class CacheSchema(TypedDict):
    f1: Dict[str, F1Data]
    mlb: Dict[str, MLBData]
    nhl: Dict[str, NHLData]
