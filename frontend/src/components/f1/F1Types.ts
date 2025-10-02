export type F1StandingType = "drivers" | "constructors"

export type Constructor = {
    constructorId: string
    name: string
    nationality: string
    wikipedia_url: string
}

export type ConstructorStanding = {
    Constructor: Constructor
    points: string
    position: string
    positionText: string
    wins: string
}

export type Driver = {
    code: string
    dateOfBirth: string
    driverId: string
    familyName: string
    givenName: string
    nationality: string
    permanentNumber: string
    url: string
}

export type DriverStandingType = {
    Constructors: Constructor[]
    Driver: Driver
    points: string
    position: string
    positionText: string
    wins: string
}

export type F1StandingsResponse = {
    error: any | null
    loading: boolean
    data: {
        driver: F1DriverStandings
        constructor: F1ConstructorStandings
    }
}

export type F1DriverStandings = { MRData: MRData<"DriverStandings"> };
export type F1ConstructorStandings = { MRData: MRData<"ConstructorStandings"> };

type MRData<T extends "DriverStandings" | "ConstructorStandings"> = {
    limit: string;
    offset: string;
    series: string;
    total: string;
    url: string;
    xmlns: string;
    StandingsTable: {
        round: string;
        season: string;
        StandingsLists: Array<
            {
                round: string;
                season: string;
            } & (T extends "DriverStandings"
                ? { DriverStandings: DriverStandingType[] }
                : { ConstructorStandings: ConstructorStanding[] })
        >;
    };
};



export type Race = {
    raceName: string
    circuitId: string
}

export type Races = {
    completed: Race[]
    scheduled: Race[]
}
