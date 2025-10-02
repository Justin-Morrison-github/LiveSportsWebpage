from typing import ClassVar, List


class CachePath:
    def __init__(self, path: str | List[str]):
        if isinstance(path, str):
            self.parts = [path]
        else:
            self.parts = path

    def __truediv__(self, other: "CachePath") -> "CachePath":
        return CachePath(self.parts + other.parts)

    def __str__(self) -> str:
        return "/".join(self.parts)

    def __repr__(self) -> str:
        return f"CachePath({self.parts!r})"

    def __iter__(self):
        return iter(self.parts)

    # Define constants as class attributes
    F1: ClassVar["CachePath"]
    MLB: ClassVar["CachePath"]
    NHL: ClassVar["CachePath"]
    DRIVERS: ClassVar["CachePath"]
    STANDINGS: ClassVar["CachePath"]
    RESULTS: ClassVar["CachePath"]


# Initialize the constants after the class definition
CachePath.F1 = CachePath("f1")
CachePath.MLB = CachePath("mlb")
CachePath.NHL = CachePath("nhl")
CachePath.DRIVERS = CachePath("drivers")
CachePath.STANDINGS = CachePath("standings")
CachePath.RESULTS = CachePath("results")
