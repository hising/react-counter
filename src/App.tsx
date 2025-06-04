import "./App.css";
import { Counter } from "./ui/Counter.tsx";
import { useState } from "react";

function App() {
    const [trigger, setTrigger] = useState(false);
    const [paused, setPaused] = useState(false);
    const [progress, setProgress] = useState(0);

    return (
        <div style={{ display: "flex", flexDirection: "column", gap: "3rem" }}>
            <h2>Basic Examples</h2>
            <Counter start={43} end={17435} duration={2000} size="xs" color="blue" />
            <Counter start={0} end={1243} duration={2000} size="sm" color="green" />
            <Counter
                start={66}
                end={1337}
                duration={1000}
                size="md"
                color="orange"
                locale="en-GB"
            />
            <Counter start={0} end={99} duration={1000} size="lg" />
            <Counter
                start={900000}
                end={3500000}
                duration={3000}
                size="xl"
                color="red"
                locale={"sv-se"}
            />

            <h2>Custom Easing Functions</h2>
            <Counter
                start={1}
                end={1723453}
                duration={300}
                size="xl"
                color="gray"
                locale={"sv-se"}
                easing={(t) => t * t}
            />
            <Counter start={0} end={8.7} decimals={1} duration={1000} size="md" color="blue" />

            <Counter
                start={50000.5}
                end={100000.75}
                duration={2000}
                size="md"
                color="red"
                locale="de"
                decimals={0}
                prefix="€" // Add Euro prefix
                suffix=" EUR" // Add suffix for clarification
                easing="easeInOut" // Use easeInOut easing
            />

            <h2>Trigger Example</h2>
            <Counter
                start={0}
                end={1000}
                duration={2000}
                size="lg"
                color="green"
                trigger={trigger}
                prefix="$"
            />
            <div>
                <button onClick={() => setTrigger(true)}>Start Animation</button>
                <button onClick={() => setTrigger(false)}>Reset Animation</button>
            </div>

            <h2>Step Examples</h2>
            <Counter
                start={0}
                end={1000}
                duration={2000}
                size="lg"
                color="green"
                step={10} // Increments by 10
                suffix=" km"
            />
            <Counter
                start={100}
                end={10000}
                duration={5000}
                size="md"
                color="red"
                step={100} // Increments by 100
                randomStep={true} // Add random variance to steps
                prefix="$"
            />

            <h2>New Animation Patterns</h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "2rem" }}>
                <div>
                    <p>Default</p>
                    <Counter
                        start={0}
                        end={1000}
                        duration={2000}
                        size="md"
                        color="blue"
                        animationPattern="default"
                    />
                </div>
                <div>
                    <p>Bounce</p>
                    <Counter
                        start={0}
                        end={1000}
                        duration={2000}
                        size="md"
                        color="green"
                        animationPattern="bounce"
                    />
                </div>
                <div>
                    <p>Pulse</p>
                    <Counter
                        start={0}
                        end={1000}
                        duration={2000}
                        size="md"
                        color="red"
                        animationPattern="pulse"
                    />
                </div>
                <div>
                    <p>Flip</p>
                    <Counter
                        start={0}
                        end={1000}
                        duration={2000}
                        size="md"
                        color="orange"
                        animationPattern="flip"
                    />
                </div>
                <div>
                    <p>Shake</p>
                    <Counter
                        start={0}
                        end={1000}
                        duration={2000}
                        size="md"
                        color="gray"
                        animationPattern="shake"
                    />
                </div>
            </div>

            <h2>Custom Bezier Curve</h2>
            <Counter
                start={0}
                end={1000}
                duration={2000}
                size="lg"
                color="blue"
                bezierCurve={[0.68, -0.55, 0.265, 1.55]}
            />

            <h2>Pause/Resume Functionality</h2>
            <Counter
                start={0}
                end={1000}
                duration={5000}
                size="lg"
                color="green"
                paused={paused}
            />
            <button onClick={() => setPaused(!paused)}>
                {paused ? 'Resume' : 'Pause'}
            </button>

            <h2>Callbacks</h2>
            <div>
                <p>Progress: {Math.round(progress * 100)}%</p>
                <Counter
                    start={0}
                    end={100}
                    duration={5000}
                    size="lg"
                    color="blue"
                    suffix="%"
                    onStart={() => console.log('Animation started')}
                    onProgress={(p) => setProgress(p)}
                    onComplete={() => console.log('Animation completed')}
                />
            </div>

            <h2>Counter Variants</h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "2rem" }}>
                <div>
                    <p>Standard</p>
                    <Counter
                        start={0}
                        end={1000}
                        duration={2000}
                        size="md"
                        color="blue"
                        variant="standard"
                    />
                </div>
                <div>
                    <p>Circular</p>
                    <Counter
                        start={0}
                        end={100}
                        duration={2000}
                        size="md"
                        color="green"
                        variant="circular"
                    />
                </div>
                <div>
                    <p>Flip</p>
                    <Counter
                        start={0}
                        end={1000}
                        duration={2000}
                        size="md"
                        color="red"
                        variant="flip"
                    />
                </div>
                <div>
                    <p>Progress Bar</p>
                    <Counter
                        start={0}
                        end={100}
                        duration={2000}
                        size="md"
                        color="orange"
                        variant="progressBar"
                        suffix="%"
                    />
                </div>
            </div>
        </div>
    );
}

export default App;
