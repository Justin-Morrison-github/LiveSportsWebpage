// hooks/useFetchStandings.ts
import { useState, useEffect } from "react";

type UseFetchStandingsOptions<T> = {
    type: string;
    year?: string;
    transform?: (data: any) => T;
};

export function useFetchStandings<T = any>({
    type,
    year,
    transform,
}: UseFetchStandingsOptions<T>) {
    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        if (!year) return;

        let isMounted = true;
        setLoading(true);

        (async () => {
            try {
                const res = await fetch(`/api/${type}/standings/${year}`);
                if (!res.ok) throw new Error(`Failed to fetch: ${res.status}`);
                const raw = await res.json();

                const processed = transform ? transform(raw) : raw;
                if (isMounted) setData(processed);
            } catch (err) {
                if (isMounted) setError(err as Error);
            } finally {
                if (isMounted) setLoading(false);
            }
        })();

        return () => {
            isMounted = false;
        };
    }, [type, year, transform]);

    return { data, loading, error };
}
