import type { MLBStandings, SortedMLBStandings } from "../MLBTypes";
import NoOuts from "../../../assets/icons/mlb/No Out.svg"
import OneOut from "../../../assets/icons/mlb/1 Out.svg"
import TwoOut from "../../../assets/icons/mlb/2 Out.svg"
import ThreeOut from "../../../assets/icons/mlb/3 Out.svg"

// src/data/teamColors.ts
export type TeamColor = {
    primary: string;
    secondary: string;
    tertiary: string;
};

export const TeamColorsMap: Record<string, TeamColor> = {
    "Arizona Diamondbacks": { primary: "#A71930", secondary: "#E3D4AD", tertiary: "#000000" },
    "Athletics": { primary: "#003831", secondary: "#EFB21E", tertiary: "#FFFFFF" },
    "Atlanta Braves": { primary: "#13274F", secondary: "#CE1141", tertiary: "#EAAA00" },
    "Baltimore Orioles": { primary: "#000000", secondary: "#DF4601", tertiary: "#FFFFFF" },
    "Boston Red Sox": { primary: "#BD3039", secondary: "#192C55", tertiary: "#FFFFFF" },
    "Chicago Cubs": { primary: "#0E3386", secondary: "#CC3433", tertiary: "#FFFFFF" },
    "Chicago White Sox": { primary: "#000000", secondary: "#C4CED4", tertiary: "#FFFFFF" },
    "Cincinnati Reds": { primary: "#C6011F", secondary: "#000000", tertiary: "#FFFFFF" },
    "Cleveland Guardians": { primary: "#0C2340", secondary: "#E4002C", tertiary: "#BEC0C2" },
    "Colorado Rockies": { primary: "#33006F", secondary: "#C4CED4", tertiary: "#000000" },
    "Detroit Tigers": { primary: "#0C2C56", secondary: "#FA4616", tertiary: "#FFFFFF" },
    "Houston Astros": { primary: "#002D62", secondary: "#EB6E1F", tertiary: "#FFFFFF" },
    "Kansas City Royals": { primary: "#004687", secondary: "#FDDC00", tertiary: "#FFFFFF" },
    "Los Angeles Angels": { primary: "#BA0021", secondary: "#003263", tertiary: "#FFFFFF" },
    "Los Angeles Dodgers": { primary: "#005A9C", secondary: "#FFFFFF", tertiary: "#FFFFFF" },
    "Miami Marlins": { primary: "#000000", secondary: "#F76A21", tertiary: "#000000" },
    "Milwaukee Brewers": { primary: "#12284B", secondary: "#FFC61E", tertiary: "#B6925E" },
    "Minnesota Twins": { primary: "#002B5C", secondary: "#D31145", tertiary: "#DDCBA4" },
    "New York Mets": { primary: "#002D72", secondary: "#FF5910", tertiary: "#FFFFFF" },
    "New York Yankees": { primary: "#1C2841", secondary: "#E4002C", tertiary: "#FFFFFF" },
    "Philadelphia Phillies": { primary: "#E81828", secondary: "#002D72", tertiary: "#FFFFFF" },
    "Pittsburgh Pirates": { primary: "#000000", secondary: "#FDB827", tertiary: "#A5ACAF" },
    "San Diego Padres": { primary: "#2F241D", secondary: "#EFB26B", tertiary: "#FFFFFF" },
    "San Francisco Giants": { primary: "#FD5A1E", secondary: "#000000", tertiary: "#27251F" },
    "Seattle Mariners": { primary: "#0C2C56", secondary: "#005C5C", tertiary: "#C4CED4" },
    "St. Louis Cardinals": { primary: "#C4112A", secondary: "#0C2340", tertiary: "#F2C500-dark" },
    "Tampa Bay Rays": { primary: "#092C5C", secondary: "#8FBCE6", tertiary: "#F5D130" },
    "Texas Rangers": { primary: "#003278", secondary: "#C0111F", tertiary: "#FFFFFF" },
    "Toronto Blue Jays": { primary: "#134A8E", secondary: "#ffffffff", tertiary: "#FFFFFF" },
    "Washington Nationals": { primary: "#AB0003", secondary: "rgba(10, 29, 114, 1)", tertiary: "#FFFFFF" },
};

export function getTeamColors(team: keyof typeof TeamColorsMap): TeamColor {
    return TeamColorsMap[team];
}

type TeamLogo = {
    href: string
}

export const TeamLogos: Record<string, TeamLogo> = {
    "Arizona Diamondbacks": { href: "https://a.espncdn.com/i/teamlogos/mlb/500-dark/ari.png" },
    "Athletics": { href: "https://a.espncdn.com/i/teamlogos/mlb/500-dark/ath.png" },
    "Oakland Athletics": { href: "https://a.espncdn.com/i/teamlogos/mlb/500-dark/ath.png" },
    "Atlanta Braves": { href: "https://a.espncdn.com/i/teamlogos/mlb/500-dark/atl.png" },
    "Baltimore Orioles": { href: "https://a.espncdn.com/i/teamlogos/mlb/500-dark/bal.png" },
    "Boston Red Sox": { href: "https://a.espncdn.com/i/teamlogos/mlb/500-dark/bos.png" },
    "Chicago Cubs": { href: "https://a.espncdn.com/i/teamlogos/mlb/500-dark/chc.png" },
    "Chicago White Sox": { href: "https://a.espncdn.com/i/teamlogos/mlb/500-dark/chw.png" },
    "Cincinnati Reds": { href: "https://a.espncdn.com/i/teamlogos/mlb/500-dark/cin.png" },
    "Cleveland Guardians": { href: "https://a.espncdn.com/i/teamlogos/mlb/500-dark/cle.png" },
    "Colorado Rockies": { href: "https://a.espncdn.com/i/teamlogos/mlb/500-dark/col.png" },
    "Detroit Tigers": { href: "https://a.espncdn.com/i/teamlogos/mlb/500-dark/det.png" },
    "Houston Astros": { href: "https://a.espncdn.com/i/teamlogos/mlb/500-dark/hou.png" },
    "Kansas City Royals": { href: "https://a.espncdn.com/i/teamlogos/mlb/500-dark/kc.png" },
    "Los Angeles Angels": { href: "https://a.espncdn.com/i/teamlogos/mlb/500-dark/laa.png" },
    "Los Angeles Dodgers": { href: "https://a.espncdn.com/i/teamlogos/mlb/500-dark/lad.png" },
    "Miami Marlins": { href: "https://a.espncdn.com/i/teamlogos/mlb/500-dark/mia.png" },
    "Milwaukee Brewers": { href: "https://a.espncdn.com/i/teamlogos/mlb/500-dark/mil.png" },
    "Minnesota Twins": { href: "https://a.espncdn.com/i/teamlogos/mlb/500-dark/min.png" },
    "New York Mets": { href: "https://a.espncdn.com/i/teamlogos/mlb/500-dark/nym.png" },
    "New York Yankees": { href: "https://a.espncdn.com/i/teamlogos/mlb/500-dark/nyy.png" },
    "Philadelphia Phillies": { href: "https://a.espncdn.com/i/teamlogos/mlb/500-dark/phi.png" },
    "Pittsburgh Pirates": { href: "https://a.espncdn.com/i/teamlogos/mlb/500-dark/pit.png" },
    "San Diego Padres": { href: "https://a.espncdn.com/i/teamlogos/mlb/500-dark/sd.png" },
    "San Francisco Giants": { href: "https://a.espncdn.com/i/teamlogos/mlb/500-dark/sf.png" },
    "Seattle Mariners": { href: "https://a.espncdn.com/i/teamlogos/mlb/500-dark/sea.png" },
    "St. Louis Cardinals": { href: "https://a.espncdn.com/i/teamlogos/mlb/500-dark/stl.png" },
    "Tampa Bay Rays": { href: "https://a.espncdn.com/i/teamlogos/mlb/500-dark/tb.png" },
    "Texas Rangers": { href: "https://a.espncdn.com/i/teamlogos/mlb/500-dark/tex.png" },
    "Toronto Blue Jays": { href: "https://a.espncdn.com/i/teamlogos/mlb/500-dark/tor.png" },
    "Washington Nationals": { href: "https://a.espncdn.com/i/teamlogos/mlb/500-dark/wsh.png" },
};

export function getTeamLogo(team: keyof typeof TeamLogos): TeamLogo {
    return TeamLogos[team];
}


export function sortStandings(standings: MLBStandings): SortedMLBStandings | null {
    if (!standings || !standings.teams) return null;

    let sortedStandings: SortedMLBStandings = {
        updated: standings.updated,
        season: standings.season,
        AL: {
            East: [],
            Central: [],
            West: [],
        },
        NL: {
            East: [],
            Central: [],
            West: [],
        }
    };

    standings.teams.forEach(team => {
        const { conference, division } = team;

        // Get the "Division" sequence for ordering inside a division
        const divisionStanding = team.standings.find(s => s.name === "Division");
        const sequence = divisionStanding ? divisionStanding.sequence : Number.MAX_SAFE_INTEGER;

        const teamWithSeq = { ...team, sequence };

        if (conference === "American League") {
            if (division.includes("East")) {
                sortedStandings.AL.East.push(teamWithSeq);
            } else if (division.includes("Central")) {
                sortedStandings.AL.Central.push(teamWithSeq);
            } else if (division.includes("West")) {
                sortedStandings.AL.West.push(teamWithSeq);
            }
        } else if (conference === "National League") {
            if (division.includes("East")) {
                sortedStandings.NL.East.push(teamWithSeq);
            } else if (division.includes("Central")) {
                sortedStandings.NL.Central.push(teamWithSeq);
            } else if (division.includes("West")) {
                sortedStandings.NL.West.push(teamWithSeq);
            }
        }
    });

    // Sort each division by Division sequence (low → high)
    const sortBySeq = (a: any, b: any) => a.sequence - b.sequence;

    sortedStandings.AL.East.sort(sortBySeq);
    sortedStandings.AL.Central.sort(sortBySeq);
    sortedStandings.AL.West.sort(sortBySeq);

    sortedStandings.NL.East.sort(sortBySeq);
    sortedStandings.NL.Central.sort(sortBySeq);
    sortedStandings.NL.West.sort(sortBySeq);

    return sortedStandings;
}


export function formatGameDate(isoString: string): string {
    const date = new Date(isoString);

    return date.toLocaleString("en-US", {
        month: "short",   // Aug
        day: "numeric",   // 14
        hour: "numeric",  // 2
        minute: "2-digit",// 05
        hour12: true,     // PM/AM
    });
}

export function iconFromOuts(outs: number | undefined): string {
    switch (outs) {
        case 0:
            return NoOuts;
        case 1:
            return OneOut;
        case 2:
            return TwoOut;
        case 3:
            return ThreeOut;
        default:
            return ""
    }
}

export function basesIconFromRunners(outs: number | undefined): string {
    switch (outs) {
        // case 0:
        //     return NoOuts;
        // case 1:
        //     return OneOut;
        // case 2:
        //     return TwoOut;
        // case 3:
        //     return ThreeOut;
        default:
            return ""
    }
}