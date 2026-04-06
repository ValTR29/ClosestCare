import {useCallback, useEffect, useRef, useState} from "react";

export interface GameStateOptions<TUserState = any, TSolution = any> {
    initialState: TUserState;
    solution?: TSolution;
    validate?: (userState: TUserState, solution?: TSolution) => number;
    isComplete?: (userState: TUserState, solution?: TSolution) => boolean;
    onComplete?: () => void;
    autoStart?: boolean;
}

export function useGameState<TUserState = any, TSolution = any>(
    {
        initialState,
        solution,
        validate,
        isComplete,
        onComplete,
        autoStart = true,
    }: GameStateOptions<TUserState, TSolution>) {

    const [userState, setUserState] = useState<TUserState>(initialState);
    const [score, setScore] = useState<number>(0);
    const [timer, setTimer] = useState<number>(0);
    const [isActive, setIsActive] = useState<boolean>(autoStart);

    const intervalRef = useRef<NodeJS.Timeout | null>(null);

    // Timer effect
    useEffect(() => {
        if (isActive) {
            intervalRef.current = setInterval(() => setTimer((t) => t + 1), 1000);
        } else if (intervalRef.current) {
            clearInterval(intervalRef.current);
        }

        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, [isActive]);

    const updateState = (newState: TUserState) => {
        setUserState(newState);

        if (validate) {
            const newScore = validate(newState, solution);
            setScore(newScore);
        }

        if (isComplete && isComplete(newState, solution)) {
            setIsActive(false);
            onComplete?.();
        }
    };

    const resetGame = useCallback((newInitialState: TUserState) => {
        setUserState(newInitialState);
        setScore(0);
        setTimer(0);
        setIsActive(autoStart);
    }, [autoStart]);

    const check = () => {
        if (validate) {
            const result = validate(userState, solution);
            setScore(() => Math.max(0, result - 10)); // example penalty
        }
    };

    return {
        userState,
        setUserState,
        updateState,
        score,
        timer,
        isActive,
        setIsActive,
        check,
        resetGame,
        setScore,
    };
}
