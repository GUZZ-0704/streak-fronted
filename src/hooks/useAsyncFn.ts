import { useCallback, useRef, useState } from "react";

export type AsyncState<T> = {
    loading: boolean;
    error: string | null;
    data: T | null;
};

export function useAsyncFn<Args extends any[], R>(
    fn: (...args: Args) => Promise<R>,
    deps: any[] = []
) {
    const mounted = useRef(true);
    const [state, setState] = useState<AsyncState<R>>({
        loading: false,
        error: null,
        data: null,
    });

    const run = useCallback(async (...args: Args) => {
        setState((s) => ({ ...s, loading: true, error: null }));
        try {
            const data = await fn(...args);
            if (mounted.current) setState({ loading: false, error: null, data });
            return data;
        } catch (e: any) {
            const msg = e?.message ?? "Unexpected error";
            if (mounted.current) setState({ loading: false, error: msg, data: null });
            throw e;
        }
    }, deps);

    const reset = useCallback(() => {
        setState({ loading: false, error: null, data: null });
    }, []);

    const unmount = useCallback(() => { mounted.current = false; }, []);
    return { ...state, run, reset, unmount };
}
