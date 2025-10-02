import { useState, useEffect } from "react";

type useFetchF1DriverResultsProps = {
    driver: string | undefined;
    year: string | undefined;
};

export function useFetchF1DriverResults({
    driver,
    year,
}: useFetchF1DriverResultsProps) {
    const [data, setData] = useState<any | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        if (!year) return;

        let isMounted = true;
        setLoading(true);

        (async () => {
            try {
                const url = `/api/f1/${year}/${driver}`
                console.log(`Fetching: ${url}`);

                const res = await fetch(url);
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
    }, [driver, year]);

    return { data, loading, error };
}
