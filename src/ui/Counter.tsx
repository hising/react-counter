import React, { useState, useRef, useEffect } from "react";
import { useSpring, animated } from "@react-spring/web";
import clsx from "clsx";
import styles from "./Counter.module.css";

type CounterSize = "xs" | "sm" | "md" | "lg" | "xl";
type CounterColor = "blue" | "green" | "red" | "orange" | "gray";

type EasingType = 
  | "linear" 
  | "easeIn" 
  | "easeOut" 
  | "easeInOut" 
  | "bounce" 
  | "elastic" 
  | "gentle" 
  | "wobbly" 
  | "stiff";

type AnimationPattern = "default" | "bounce" | "pulse" | "flip" | "shake";

type CounterVariant = "standard" | "circular" | "flip" | "progressBar";

interface CounterProps {
    start: number;
    end: number;
    duration?: number;
    size?: CounterSize;
    color?: CounterColor;
    locale?: string;
    decimals?: number;
    prefix?: string;
    suffix?: string;
    easing?: EasingType | ((t: number) => number);
    trigger?: boolean;
    step?: number; // Incremental step size
    randomStep?: boolean; // Add randomness to steps
    animationPattern?: AnimationPattern; // Animation pattern to use
    bezierCurve?: [number, number, number, number]; // Custom bezier curve for easing
    paused?: boolean; // Whether the animation is paused
    variant?: CounterVariant; // Type of counter to display
    onStart?: () => void; // Callback when animation starts
    onProgress?: (progress: number) => void; // Callback during animation
    onComplete?: () => void; // Callback when animation completes
}

const predefinedEasings: Record<EasingType, (t: number) => number> = {
    linear: (t) => t,
    easeIn: (t) => t * t,
    easeOut: (t) => 1 - Math.pow(1 - t, 2),
    easeInOut: (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2),
    bounce: (t) => {
        const n1 = 7.5625;
        const d1 = 2.75;
        if (t < 1 / d1) {
            return n1 * t * t;
        } else if (t < 2 / d1) {
            return n1 * (t -= 1.5 / d1) * t + 0.75;
        } else if (t < 2.5 / d1) {
            return n1 * (t -= 2.25 / d1) * t + 0.9375;
        } else {
            return n1 * (t -= 2.625 / d1) * t + 0.984375;
        }
    },
    elastic: (t) => {
        return t === 0 
            ? 0 
            : t === 1 
            ? 1 
            : -Math.pow(2, 10 * t - 10) * Math.sin((t * 10 - 10.75) * ((2 * Math.PI) / 3));
    },
    gentle: (t) => t * (2 - t),
    wobbly: (t) => {
        return t * t * (3.0 - 2.0 * t);
    },
    stiff: (t) => {
        return t * t * t * (t * (t * 6 - 15) + 10);
    }
};

// Function to create a bezier curve easing function
const createBezierEasing = (x1: number, y1: number, x2: number, y2: number) => {
    return (t: number) => {
        // Simple cubic bezier curve implementation
        const cx = 3 * x1;
        const bx = 3 * (x2 - x1) - cx;
        const ax = 1 - cx - bx;

        const cy = 3 * y1;
        const by = 3 * (y2 - y1) - cy;
        const ay = 1 - cy - by;

        const sampleCurveX = (t: number) => ((ax * t + bx) * t + cx) * t;
        const sampleCurveY = (t: number) => ((ay * t + by) * t + cy) * t;
        const sampleCurveDerivativeX = (t: number) => (3 * ax * t + 2 * bx) * t + cx;

        // Newton-Raphson iteration to find t for a given x
        let tValue = t;
        for (let i = 0; i < 8; i++) {
            const x = sampleCurveX(tValue) - t;
            if (Math.abs(x) < 1e-6) break;
            const d = sampleCurveDerivativeX(tValue);
            if (Math.abs(d) < 1e-6) break;
            tValue = tValue - x / d;
        }

        return sampleCurveY(tValue);
    };
};

export const Counter: React.FC<CounterProps> = ({
    start,
    end,
    duration = 2000,
    size = "md",
    color = "blue",
    locale = "en",
    decimals = 0,
    prefix = "",
    suffix = "",
    easing = "linear",
    trigger = true,
    step,
    randomStep = false,
    animationPattern = "default",
    bezierCurve,
    paused = false,
    variant = "standard",
    onStart,
    onProgress,
    onComplete,
}) => {
    const [countingFinished, setCountingFinished] = useState(false);
    const [showAnimation, setShowAnimation] = useState(false);
    const [animationState, setAnimationState] = useState<"running" | "paused" | "completed">("running");
    const springApi = useRef<any>(null);
    const progressRef = useRef<number>(0);

    // Determine the easing function to use
    let easingFunction;
    if (bezierCurve) {
        // Use custom bezier curve if provided
        easingFunction = createBezierEasing(...bezierCurve);
    } else if (typeof easing === "string") {
        // Use predefined easing
        easingFunction = predefinedEasings[easing];
    } else {
        // Use custom function
        easingFunction = easing;
    }

    const calculateStep = (value: number) => {
        if (!step) return value; // Smooth animation
        const increment = step || 1;
        const randomFactor = randomStep ? Math.random() * 0.5 + 0.75 : 1; // Add randomness
        return Math.round(value / increment) * increment * randomFactor;
    };

    // Handle pause/resume
    useEffect(() => {
        if (paused && animationState === "running") {
            springApi.current?.pause();
            setAnimationState("paused");
        } else if (!paused && animationState === "paused") {
            springApi.current?.resume();
            setAnimationState("running");
        }
    }, [paused, animationState]);

    // Call onProgress callback
    useEffect(() => {
        if (onProgress && progressRef.current > 0 && progressRef.current < 1) {
            onProgress(progressRef.current);
        }
    }, [onProgress]);

    const [springs, api] = useSpring(() => ({
        from: { number: start },
        to: { number: end },
        config: { 
            duration, 
            easing: easingFunction,
        },
        reset: !trigger,
        pause: paused,
        onChange: ({ value }: { value: { number: number } }) => {
            // Calculate progress (0 to 1)
            const progress = (value.number - start) / (end - start);
            progressRef.current = progress;
        },
        onStart: () => {
            setAnimationState("running");
            setCountingFinished(false);
            setShowAnimation(false);
            if (onStart) onStart();
        },
        onRest: () => {
            setCountingFinished(true);
            setShowAnimation(true);
            setAnimationState("completed");
            if (onComplete) onComplete();
        }
    }), [start, end, duration, easingFunction, trigger, paused, onStart, onComplete]);

    // Store the api in the ref
    useEffect(() => {
        springApi.current = api;
    }, [api]);

    const { number } = springs;

    const formatNumber = (value: number) => {
        return new Intl.NumberFormat(locale, {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
        }).format(value);
    };

    // Get the animation class based on the pattern
    const getAnimationClass = () => {
        switch (animationPattern) {
            case "bounce":
                return styles.bounce;
            case "pulse":
                return styles.pulse;
            case "flip":
                return styles.flip;
            case "shake":
                return styles.shake;
            default:
                return styles.animatedNumber;
        }
    };

    // Standard counter rendering
    const renderStandardCounter = () => (
        <div className={styles.counterContainer}>
            {countingFinished && (
                <span
                    className={clsx(
                        styles.number,
                        styles.staticNumber,
                        styles[size],
                        styles[color]
                    )}
                >
                    {prefix}
                    {formatNumber(end)}
                    {suffix}
                </span>
            )}
            {showAnimation && (
                <span
                    className={clsx(
                        styles.number,
                        getAnimationClass(), // Use the animation pattern
                        styles[size],
                        styles[color]
                    )}
                >
                    {prefix}
                    {formatNumber(end)}
                    {suffix}
                </span>
            )}
            {!countingFinished && (
                <animated.span 
                    className={clsx(
                        styles.number, 
                        styles.dull, 
                        styles[size],
                        animationState === "paused" && styles.paused // Add paused class if paused
                    )}
                >
                    {number.to((n: number) => `${prefix}${formatNumber(calculateStep(n))}${suffix}`)}
                </animated.span>
            )}
        </div>
    );

    // Circular counter rendering
    const renderCircularCounter = () => {
        const progress = (number.get() - start) / (end - start);
        const degrees = progress * 360;
        const isMoreThanHalf = degrees > 180;

        const circleSize = {
            xs: 60,
            sm: 80,
            md: 100,
            lg: 120,
            xl: 150
        }[size as CounterSize] || 100;

        return (
            <div className={styles.circularContainer} style={{ width: circleSize, height: circleSize }}>
                <div className={styles.circularBackground} style={{ width: circleSize, height: circleSize }}>
                    <div 
                        className={clsx(
                            styles.circularProgress,
                            countingFinished && styles.circularProgressComplete
                        )}
                        style={{ 
                            clip: isMoreThanHalf ? `rect(0, ${circleSize}px, ${circleSize}px, 0)` : `rect(0, ${circleSize}px, ${circleSize}px, ${circleSize/2}px)`,
                            transform: `rotate(${degrees}deg)`
                        }}
                    >
                        <div 
                            className={clsx(
                                styles.circularProgressFill,
                                countingFinished && styles.circularProgressFillComplete
                            )}
                            style={{ 
                                clip: isMoreThanHalf ? `rect(0, ${circleSize/2}px, ${circleSize}px, 0)` : `rect(0, ${circleSize/2}px, ${circleSize}px, 0)`,
                                transform: isMoreThanHalf ? 'rotate(180deg)' : 'rotate(0deg)',
                                background: styles[color].background || styles.blue.background
                            }}
                        />
                    </div>
                    <div className={styles.circularInner}>
                        {countingFinished && (
                            <span
                                className={clsx(
                                    styles.number,
                                    styles.staticNumber,
                                    styles[size],
                                    styles[color]
                                )}
                                style={{ position: 'static', fontSize: circleSize / 4 }}
                            >
                                {prefix}
                                {formatNumber(end)}
                                {suffix}
                            </span>
                        )}
                        {showAnimation && (
                            <span
                                className={clsx(
                                    styles.number,
                                    getAnimationClass(), // Use the animation pattern
                                    styles[size],
                                    styles[color]
                                )}
                                style={{ position: 'static', fontSize: circleSize / 4 }}
                            >
                                {prefix}
                                {formatNumber(end)}
                                {suffix}
                            </span>
                        )}
                        {!countingFinished && (
                            <animated.span 
                                className={clsx(
                                    styles.number, 
                                    styles.dull, 
                                    animationState === "paused" && styles.paused
                                )}
                                style={{ position: 'static', fontSize: circleSize / 4 }}
                            >
                                {number.to((n: number) => `${prefix}${formatNumber(calculateStep(n))}${suffix}`)}
                            </animated.span>
                        )}
                    </div>
                </div>
            </div>
        );
    };

    // Flip counter rendering
    const renderFlipCounter = () => {
        const currentValue = Math.floor(number.get());
        const nextValue = currentValue + 1 <= end ? currentValue + 1 : currentValue;
        const progress = (number.get() - start) / (end - start);
        const isFlipping = progress > 0 && progress < 1 && currentValue !== nextValue;

        const cardSize = {
            xs: { width: 30, height: 40 },
            sm: { width: 40, height: 60 },
            md: { width: 60, height: 80 },
            lg: { width: 80, height: 120 },
            xl: { width: 100, height: 150 }
        }[size as CounterSize] || { width: 60, height: 80 };

        return (
            <div className={styles.flipContainer} style={{ width: cardSize.width, height: cardSize.height }}>
                <div className={clsx(styles.flipCard, isFlipping && styles.flipping)}>
                    <div 
                        className={styles.flipCardFront}
                        style={{ 
                            fontSize: cardSize.width / 2,
                            background: styles[color].background || styles.blue.background,
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent'
                        }}
                    >
                        {prefix}{formatNumber(currentValue)}{suffix}
                    </div>
                    <div 
                        className={styles.flipCardBack}
                        style={{ 
                            fontSize: cardSize.width / 2,
                            background: styles[color].background || styles.blue.background,
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent'
                        }}
                    >
                        {prefix}{formatNumber(nextValue)}{suffix}
                    </div>
                </div>
            </div>
        );
    };

    // Progress bar counter rendering
    const renderProgressBarCounter = () => {
        const progress = (number.get() - start) / (end - start);
        const width = `${progress * 100}%`;

        return (
            <div className={styles.progressBarContainer} style={{ height: parseInt(styles[size].fontSize) * 1.5 }}>
                <div 
                    className={clsx(
                        styles.progressBarFill,
                        countingFinished && styles.progressBarFillComplete
                    )}
                    style={{ 
                        width, 
                        background: styles[color].background || styles.blue.background
                    }}
                />
                <div className={styles.progressBarText}>
                    {countingFinished && (
                        <span
                            className={clsx(
                                styles.staticNumber,
                                styles[size],
                                styles[color]
                            )}
                        >
                            {prefix}
                            {formatNumber(end)}
                            {suffix}
                        </span>
                    )}
                    {showAnimation && (
                        <span
                            className={clsx(
                                getAnimationClass(), // Use the animation pattern
                                styles[size],
                                styles[color]
                            )}
                        >
                            {prefix}
                            {formatNumber(end)}
                            {suffix}
                        </span>
                    )}
                    {!countingFinished && (
                        <animated.span className={clsx(styles.dull, animationState === "paused" && styles.paused)}>
                            {number.to((n: number) => `${prefix}${formatNumber(calculateStep(n))}${suffix}`)}
                        </animated.span>
                    )}
                </div>
            </div>
        );
    };

    // Render the appropriate counter based on the variant
    switch (variant) {
        case "circular":
            return renderCircularCounter();
        case "flip":
            return renderFlipCounter();
        case "progressBar":
            return renderProgressBarCounter();
        case "standard":
        default:
            return renderStandardCounter();
    }
};
