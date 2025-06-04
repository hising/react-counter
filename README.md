# React Counter

A customizable React component for animating number transitions with various effects and styles.

## Installation

```bash
npm install react-counter
# or
yarn add react-counter
```

## Basic Usage

```jsx
import { Counter } from 'react-counter';

function App() {
  return (
    <Counter 
      start={0} 
      end={1000} 
      duration={2000} 
      size="md" 
      color="blue" 
    />
  );
}
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `start` | number | required | Starting value of the counter |
| `end` | number | required | Ending value of the counter |
| `duration` | number | 2000 | Duration of the animation in milliseconds |
| `size` | "xs" \| "sm" \| "md" \| "lg" \| "xl" | "md" | Size of the counter text |
| `color` | "blue" \| "green" \| "red" \| "orange" \| "gray" | "blue" | Color theme of the counter |
| `locale` | string | "en" | Locale for number formatting |
| `decimals` | number | 0 | Number of decimal places to show |
| `prefix` | string | "" | Text to display before the number (e.g., "$") |
| `suffix` | string | "" | Text to display after the number (e.g., "km") |
| `easing` | string \| function | "linear" | Easing function for the animation |
| `trigger` | boolean | true | Whether to start the animation |
| `step` | number | undefined | Incremental step size |
| `randomStep` | boolean | false | Add randomness to steps |
| `animationPattern` | string | "default" | Animation pattern to use |
| `bezierCurve` | [number, number, number, number] | undefined | Custom bezier curve for easing |
| `paused` | boolean | false | Whether the animation is paused |
| `variant` | string | "standard" | Type of counter to display |
| `onStart` | function | undefined | Callback when animation starts |
| `onProgress` | function | undefined | Callback during animation |
| `onComplete` | function | undefined | Callback when animation completes |

## Animation Options

### Easing Types

The `easing` prop accepts the following predefined values:

- `"linear"` - Constant speed
- `"easeIn"` - Accelerating from zero velocity
- `"easeOut"` - Decelerating to zero velocity
- `"easeInOut"` - Acceleration until halfway, then deceleration
- `"bounce"` - Bouncing effect
- `"elastic"` - Elastic/spring effect
- `"gentle"` - Gentle deceleration
- `"wobbly"` - Wobbly effect
- `"stiff"` - Stiff/sharp effect

You can also provide a custom easing function:

```jsx
<Counter
  start={0}
  end={1000}
  easing={(t) => t * t} // Custom quadratic easing
/>
```

### Custom Bezier Curves

For more precise control over the animation curve, you can use the `bezierCurve` prop:

```jsx
<Counter
  start={0}
  end={1000}
  bezierCurve={[0.68, -0.55, 0.265, 1.55]} // Custom cubic-bezier
/>
```

### Animation Patterns

The `animationPattern` prop controls the visual effect when the counter reaches its end value:

- `"default"` - Zoom out effect
- `"bounce"` - Bouncing effect
- `"pulse"` - Pulsing effect
- `"flip"` - Flipping effect
- `"shake"` - Shaking effect

### Pause and Resume

You can pause and resume the animation using the `paused` prop:

```jsx
function App() {
  const [paused, setPaused] = useState(false);

  return (
    <>
      <Counter
        start={0}
        end={1000}
        paused={paused}
      />
      <button onClick={() => setPaused(!paused)}>
        {paused ? 'Resume' : 'Pause'}
      </button>
    </>
  );
}
```

## Examples

### Currency Counter

```jsx
<Counter
  start={0}
  end={1000}
  prefix="$"
  decimals={2}
  color="green"
  easing="easeOut"
/>
```

### Progress Counter with Callbacks

```jsx
<Counter
  start={0}
  end={100}
  suffix="%"
  onStart={() => console.log('Animation started')}
  onProgress={(progress) => console.log(`Progress: ${progress * 100}%`)}
  onComplete={() => console.log('Animation completed')}
/>
```

### Custom Animation

```jsx
<Counter
  start={0}
  end={1000}
  animationPattern="bounce"
  bezierCurve={[0.68, -0.55, 0.265, 1.55]}
/>
```

### Counter Variants

The `variant` prop allows you to choose different visual representations of the counter:

#### Standard Counter (default)

```jsx
<Counter
  start={0}
  end={1000}
  variant="standard"
/>
```

#### Circular Counter

A circular progress indicator with the counter value in the center.

```jsx
<Counter
  start={0}
  end={100}
  variant="circular"
  color="green"
/>
```

#### Flip Counter

A card that flips to show the next number, similar to an old-style flip clock.

```jsx
<Counter
  start={0}
  end={1000}
  variant="flip"
  color="blue"
/>
```

#### Progress Bar Counter

A horizontal progress bar with the counter value displayed on top.

```jsx
<Counter
  start={0}
  end={100}
  variant="progressBar"
  color="orange"
  suffix="%"
/>
```
