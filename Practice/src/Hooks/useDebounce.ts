import { useEffect, useState } from "react";



export function useDebounce<T>(value : T, delay: number): T{
    const [debouncedValue, setDebouncedValue] = useState<T>(value);

    useEffect(()=>{

        // Set timer to update the value after the delay
        const handler = setTimeout(()=>{
            setDebouncedValue(value);
        },delay)

        // if user types again before the delay is over, clear the timeout and restart it.
        return ()=>{
            clearTimeout(handler);
        };
    }, [value, delay])


    return debouncedValue;
}