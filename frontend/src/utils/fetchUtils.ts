import type { SetStateAction } from "react";

type FetchStandingsProps = {
    type: "mlb" | "nhl" | "f1"
    year: number | string
    setState: React.Dispatch<SetStateAction<any>>
    setLoading: React.Dispatch<SetStateAction<boolean>>
    preStoreFunction?: (data: any) => any
}

export async function fetchStandings({ type, year, setState, setLoading, preStoreFunction }: FetchStandingsProps) {
    try {
        const res = await fetch(`/api/${type}/standings/${year}`);
        const data = await res.json();
        console.log(data);

        if (preStoreFunction) {
            setState(preStoreFunction(data) || null);
        }
        else {
            setState(data)
        }
    } catch (err) {
        console.error("Failed to fetch MLB games:", err);
    } finally {
        setLoading(false);
    }
}

type FetchLiveProps = {
    type: "mlb" | "nhl" | "f1"
    setState: React.Dispatch<SetStateAction<any>>
    setLoading: React.Dispatch<SetStateAction<boolean>>
    preStoreFunction?: (data: any) => any
}

export async function fetchLive({ type, setState, setLoading, preStoreFunction }: FetchLiveProps) {
    try {
        const res = await fetch(`/api/${type}/live`);
        const data = await res.json();
        console.log(data)
        if (preStoreFunction) {
            setState(preStoreFunction(data) || null);
        }
        else {
            setState(data)
        }
    } catch (err) {
        console.error("Failed to fetch MLB games:", err);
    } finally {
        setLoading(false);
    }
}