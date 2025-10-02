// Basic reusable types
export type UUID = string;
export type ISODate = string;
export type Conference = "AL" | "NL";
export type GameStatus = "Final" | "In Progress" | "Scheduled"
export type SeasonType = "Regular Season" | "Post Season" | "Pre Season"
export type Position = "C" | "P" | "1B" | "2B" | "SS" | "3B" | "LF" | "CF" | "RF" | "DH" | "PH"

export interface Team {
    id: UUID;
    name: TeamName;
}

export interface Player {
    id: UUID;
    name: string;
    position: Position;
    number: string;
    played: boolean;
    started: boolean;
    stats: BattingStats | PitchingStats;
}

export interface BattingStats {
    batting_air_outs: number
    batting_at_bats: number
    batting_at_bats_per_home_run: number
    batting_base_on_balls: number
    batting_catchers_interference: number
    batting_caught_stealing: number
    batting_doubles: number
    batting_fly_outs: number
    batting_ground_into_double_play: number
    batting_ground_into_triple_play: number
    batting_ground_outs: number
    batting_hit_by_pitch: number
    batting_hits: number
    batting_home_runs: number
    batting_intentional_walks: number
    batting_left_on_base: number
    batting_line_outs: number
    batting_note: number
    batting_pickoffs: number
    batting_plate_appearances: number
    batting_pop_outs: number
    batting_rbi: number
    batting_runs: number
    batting_sac_bunts: number
    batting_sac_flies: number
    batting_stolen_base_pct: number
    batting_stolen_bases: number
    batting_strikeouts: number
    batting_summary: string
    batting_total_bases: number
    batting_triples: number
    fielding_assists: number
    fielding_caught_stealing: number
    fielding_caught_stealing_pct: number
    fielding_chances: number
    fielding_errors: number
    fielding_passed_ball: number
    fielding_pickoffs: number
    fielding_put_outs: number
    fielding_stolen_base_pct: number
    fielding_stolen_bases: number

}

export interface PitchingStats {
    fielding_assists: number
    fielding_caught_stealing: number
    fielding_caught_stealing_pct: number
    fielding_chances: number
    fielding_errors: number
    fielding_passed_ball: number
    fielding_pickoffs: number
    fielding_put_outs: number
    fielding_stolen_base_pct: number
    fielding_stolen_bases: number
    pitching_air_outs: number
    pitching_at_bats: number
    pitching_balks: number
    pitching_balls: number
    pitching_base_on_balls: number
    pitching_batters_faced: number
    pitching_catchers_interference: number
    pitching_caught_stealing: number
    pitching_doubles: number
    pitching_earned_runs: number
    pitching_fly_outs: number
    pitching_ground_outs: number
    pitching_hit_by_pitch: number
    pitching_hits: number
    pitching_home_runs: number
    pitching_home_runs_per_9: number
    pitching_inherited_runners: number
    pitching_inherited_runners_scored: number
    pitching_innings_pitched: number
    pitching_intentional_walks: number
    pitching_line_outs: number
    pitching_outs: number
    pitching_pickoffs: number
    pitching_pitches_thrown: number
    pitching_pop_outs: number
    pitching_rbi: number
    pitching_runs: number
    pitching_runs_scored_per_9: number
    pitching_sac_bunts: number
    pitching_sac_flies: number
    pitching_stolen_base_pct: number
    pitching_stolen_bases: number
    pitching_strike_pct: number
    pitching_strikeouts: number
    pitching_strikes: number
    pitching_summary: string
    pitching_triples: number
    pitching_wild_pitches: number
}

export type Stats = BattingStats & PitchingStats
export type TeamName = "Arizona Diamondbacks"
    | "Athletics"
    | "Atlanta Braves"
    | "Baltimore Orioles"
    | "Boston Red Sox"
    | "Chicago Cubs"
    | "Chicago White Sox"
    | "Cincinnati Reds"
    | "Cleveland Guardians"
    | "Colorado Rockies"
    | "Detroit Tigers"
    | "Houston Astros"
    | "Kansas City Royals"
    | "Los Angeles Angels"
    | "Los Angeles Dodgers"
    | "Miami Marlins"
    | "Milwaukee Brewers"
    | "Minnesota Twins"
    | "New York Mets"
    | "New York Yankees"
    | "Philadelphia Phillies"
    | "Pittsburgh Pirates"
    | "San Diego Padres"
    | "San Francisco Giants"
    | "Seattle Mariners"
    | "St. Louis Cardinals"
    | "Tampa Bay Rays"
    | "Texas Rangers"
    | "Toronto Blue Jays"
    | "Washington Nationals"

export type Season = {
    year: number;
    type: SeasonType;
}

// Root type
export interface MLBGameType {
    date: ISODate;
    status: GameStatus;
    season: Season;
    id: UUID;
    teams: {
        away: Team;
        home: Team;
    };
    starters: {
        away: Omit<Player, "position" | "number" | "played" | "started" | "stats">;
        home: Omit<Player, "position" | "number" | "played" | "started" | "stats">;
    };
    venue: {
        name: string;
        location: string;
    };
    officials: {
        name: string;
        type: string;
    }[];
    live?: {
        period: number;
        inning: string;
        count: {
            balls: number;
            strikes: number;
            outs: number;
        };
        defense: {
            team: Team;
            pitcher: Player;
            catcher: Player;
            first: Player;
            second: Player;
            third: Player;
            shortstop: Player;
            left: Player;
            center: Player;
            right: Player;
        };
        offense: {
            team: Team;
            batter: Player;
        };
    };
    scores: GameScore;
    scoring: {
        periods: {
            number: number;
            type: string;
            plays: {
                team: Team;
                batter: Player;
                pitcher: Player;
                description: string;
                score: {
                    away: number;
                    home: number;
                };
            }[];
        }[];
    };
    stats: {
        away: Record<string, number>;
        home: Record<string, number>;
    };
    rosters: {
        away: Player[];
        home: Player[];
    };
}

export interface GameScore {
    periods: InningInfo[]
    total: {
        away: InningStats
        home: InningStats
    }
}

export interface InningInfo {
    number: number
    away: InningStats
    home: InningStats
    type: "Regulation" | "Extra"
}

export interface InningStats {
    runs: number
    hits: number
    errors: number
    left_on_base: number
}

// Response type
export interface MLBGamesResponse {
    games: MLBGameType[];
}

export interface MLBTeamStanding {
    id: UUID,
    name: string,
    abbreviation: string,
    location: string
    nickname: string
    division: string
    conference: string
    logo: string,
    standings: [
        {
            name: "Division",
            sequence: number
        },
        {
            name: "Conference",
            sequence: number
        },
        {
            name: "League",
            sequence: number
        }
    ],
    streak: {
        type: "Win" | "Lose",
        number: 1,
        code: string
    },
    records: [
        {
            split: string,
            games: number,
            wins: number,
            losses: number,
            pct: number
        }
    ]
}

export interface MLBStandings {
    updated: string
    league: {
        id: "mlb"
        name: "MLB"
        sport: "Baseball"
    },
    season: Season
    teams: MLBTeamStanding[]
}

export interface SortedMLBStandings {
    updated: string
    season: Season
    AL: {
        East: MLBTeamStanding[]
        Central: MLBTeamStanding[]
        West: MLBTeamStanding[]
    }
    NL: {
        East: MLBTeamStanding[]
        Central: MLBTeamStanding[]
        West: MLBTeamStanding[]
    }
}