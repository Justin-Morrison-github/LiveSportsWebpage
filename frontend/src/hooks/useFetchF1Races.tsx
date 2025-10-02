// hooks/useFetchStandings.ts
import { useState, useEffect } from "react";



export function useFetchF1Races() {
    const [data, setData] = useState<null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        let isMounted = true;
        setLoading(true);

        (async () => {
            try {
                const res = await fetch(`/api/f1`);
                if (!res.ok) throw new Error(`Failed to fetch: ${res.status}`);
                const raw = await res.json();

                if (isMounted) setData(raw);
            } catch (err) {
                if (isMounted) setError(err as Error);
            } finally {
                if (isMounted) setLoading(false);
            }
        })();

        return () => {
            isMounted = false;
        };
    }, []);

    return { data, loading, error };
}
