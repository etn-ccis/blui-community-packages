# BarChart Component — Code Walkthrough

A complete section-by-section breakdown of `BarChart.tsx`, covering every import, helper function, sub-component, type, and the main export.

---

## Table of Contents

1. [Imports](#1-imports)
2. [Helper Function — `getRoundedRectPath`](#2-helper-function--getroundedrectpath)
3. [Sub-component — `ThresholdBarShape`](#3-sub-component--thresholdbarshape)
4. [Sub-component — `CustomRefLabel`](#4-sub-component--customreflabel)
5. [Utility — `handleLegendClick`](#5-utility--handlelegendclick)
6. [Sub-component — `CheckboxLegend`](#6-sub-component--checkboxlegend)
7. [Sub-component — `CircleLegend`](#7-sub-component--circlelegend)
8. [Sub-component — `XChannelValueLabel`](#8-sub-component--xchannelvaluelabel)
9. [Sub-component — `YChannelValueLabel`](#9-sub-component--ychannelvaluelabel)
10. [Sub-component — `HorizontalXValueLabel`](#10-sub-component--horizontalxvaluelabel)
11. [Sub-component — `HorizontalYCategoryLabel`](#11-sub-component--horizontalycategorylabel)
12. [Sub-component — `MultiPointTooltipWithHeading`](#12-sub-component--multipointtooltipwithheading)
13. [Main Component — `BarChart`](#13-main-component--barchart)
    - [Props destructuring & derived state](#131-props-destructuring--derived-state)
    - [useState hooks](#132-usestate-hooks)
    - [Event handlers](#133-event-handlers)
    - [Tooltip JSX variable](#134-tooltip-jsx-variable)
    - [Legend payload & sizing](#135-legend-payload--sizing)
    - [Return JSX — Legend](#136-return-jsx--legend)
    - [Return JSX — RechartsBarChart internals](#137-return-jsx--rechartsbarcharT-internals)
    - [Return JSX — Bars](#138-return-jsx--bars)
    - [Return JSX — Reference Lines](#139-return-jsx--reference-lines)
14. [Types Reference](#14-types-reference)

---

## 1. Imports

```tsx
import React, { useState } from 'react';
import { ChannelValue } from '@brightlayer-ui/react-components';
import { Box, Typography, Checkbox, useTheme } from '@mui/material';
import {
    BarChart as RechartsBarChart,
    Bar,
    Cell,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    CartesianAxis,
    ReferenceLine,
    ReferenceArea,
    ResponsiveContainer,
} from 'recharts';
import _ from 'lodash';
import {
    BarChartProps,
    CheckboxLegendProps,
    CircleLegendProps,
    CustomRefLabelProps,
    HorizontalXValueLabelProps,
    HorizontalYCategoryLabelProps,
    MultiPointTooltipWithHeadingProps,
    XChannelValueLabelProps,
    YChannelValueLabelProps,
    ThresholdBarShapeProps,
} from './types';
import { ThresholdIcon } from './ThresholdIcon';
import { dataVisLightColors, dataVisDarkColors, dataVisUnderlay } from '../../tokens';
```

| Import | Source | Purpose |
|---|---|---|
| `React`, `useState` | `react` | Core React library and state hook |
| `ChannelValue` | `@brightlayer-ui/react-components` | Brightlayer UI component for displaying a value + unit pair |
| `Box`, `Typography`, `Checkbox`, `useTheme` | `@mui/material` | MUI layout, text, checkbox, and theme access |
| `RechartsBarChart`, `Bar`, `Cell`, `XAxis`, `YAxis`, `CartesianGrid`, `Tooltip`, `CartesianAxis`, `ReferenceLine`, `ReferenceArea`, `ResponsiveContainer` | `recharts` | Core chart primitives from the Recharts library |
| `_` | `lodash` | Utility library; used here for `_.includes` |
| Type imports | `./types` | TypeScript prop interfaces for each sub-component |
| `ThresholdIcon` | `./ThresholdIcon` | SVG icon shown in the tooltip when a threshold is set |
| `dataVisLightColors`, `dataVisDarkColors`, `dataVisUnderlay` | `../../tokens` | Design-token color palettes for light/dark mode and threshold danger color |

---

## 2. Helper Function — `getRoundedRectPath`

```tsx
const getRoundedRectPath = (
    x: number,
    y: number,
    width: number,
    height: number,
    radius: number,
    isHorizontal: boolean
): string => {
    const r = Math.min(radius, width / 2, height / 2);
    if (isHorizontal) {
        // Round only right corners (topRight, bottomRight)
        return `
            M ${x},${y}
            L ${x + width - r},${y}
            Q ${x + width},${y} ${x + width},${y + r}
            L ${x + width},${y + height - r}
            Q ${x + width},${y + height} ${x + width - r},${y + height}
            L ${x},${y + height}
            L ${x},${y}
            Z
        `;
    }
    // Round only top corners (topLeft, topRight)
    return `
        M ${x},${y + height}
        L ${x},${y + r}
        Q ${x},${y} ${x + r},${y}
        L ${x + width - r},${y}
        Q ${x + width},${y} ${x + width},${y + r}
        L ${x + width},${y + height}
        L ${x},${y + height}
        Z
    `;
};
```

### What it does
Generates an SVG `<path>` `d` attribute string for a rectangle with **selectively rounded corners**:
- **Vertical bar** (`isHorizontal = false`): rounds the **top-left and top-right** corners only (the visible "cap" of the bar).
- **Horizontal bar** (`isHorizontal = true`): rounds the **top-right and bottom-right** corners only (the leading edge of a horizontal bar).

### Why not `<rect rx>`?
`<rect rx>` rounds all four corners equally. This function gives fine control so only the outermost edge of a bar looks rounded while the base stays flat (important for grouped/stacked bars where the base sits against a grid line or another bar).

### SVG path commands used
| Command | Meaning |
|---|---|
| `M x,y` | Move to starting point |
| `L x,y` | Draw a straight line to point |
| `Q cx,cy x,y` | Quadratic Bézier curve (used for the corner arc) |
| `Z` | Close the path |

### Safety clamp
```tsx
const r = Math.min(radius, width / 2, height / 2);
```
Prevents `r` from being larger than half the bar's width or height, which would produce a degenerate/inverted shape.

---

## 3. Sub-component — `ThresholdBarShape`

```tsx
const ThresholdBarShape = (props: ThresholdBarShapeProps): JSX.Element => {
    const { x, y, width, height, fill, threshold, thresholdColor, value, radius, isHorizontal, strokeWidth } = props;

    const topRadius = radius?.[0] || 0;

    // Apply gap for stacked bars by adjusting dimensions
    const gap = strokeWidth || 0;
    const adjustedHeight = isHorizontal ? height : Math.max(0, height - gap);
    const adjustedWidth = isHorizontal ? Math.max(0, width - gap) : width;
    const adjustedY = isHorizontal ? y : y + gap;

    // --- Case 1: No threshold ---
    if (threshold === undefined) { /* renders plain bar */ }

    // --- Case 2: Value does not exceed threshold ---
    const exceedsThreshold = threshold >= 0 ? value > 0 && value > threshold : value < 0 && value < threshold;
    if (!exceedsThreshold) { /* renders plain bar */ }

    // --- Case 3: Value exceeds threshold — split bar ---
    const thresholdRatio = Math.min(1, Math.max(0, Math.abs(threshold) / Math.abs(value)));

    if (isHorizontal) {
        const thresholdWidth = adjustedWidth * thresholdRatio;
        const overflowWidth = adjustedWidth - thresholdWidth;
        return ( /* Two <rect> or <path> segments side by side */ );
    }
    const thresholdHeight = adjustedHeight * thresholdRatio;
    const overflowHeight = adjustedHeight - thresholdHeight;
    return ( /* Two <rect> or <path> segments stacked */ );
};
```

### Purpose
A **custom Recharts bar shape** that renders a two-tone bar when the value exceeds a threshold.

### Three rendering cases

| Case | Condition | Output |
|---|---|---|
| No threshold | `threshold === undefined` | Single plain rectangle (with optional rounded cap) |
| Below threshold | `!exceedsThreshold` | Single plain rectangle |
| Above threshold | `exceedsThreshold === true` | Two segments: bottom/left = normal color, top/right = `thresholdColor` |

### Threshold ratio calculation
```tsx
const thresholdRatio = Math.min(1, Math.max(0, Math.abs(threshold) / Math.abs(value)));
```
Gives the fraction of the bar that represents the "safe" zone (below threshold). Clamped to `[0, 1]` to handle edge cases.

### Stacked bar gap
`strokeWidth` is repurposed as a gap size for stacked bars. A small pixel offset (`adjustedY = y + gap`, `adjustedHeight = height - gap`) creates a visual separator between stacked segments.

### Sign handling for negative values
```tsx
const exceedsThreshold = threshold >= 0
    ? value > 0 && value > threshold      // positive threshold
    : value < 0 && value < threshold;     // negative threshold (more negative = exceeds)
```
Supports both positive and negative threshold values correctly.

---

## 4. Sub-component — `CustomRefLabel`

```tsx
const CustomRefLabel = ({
    refLineStyle,
    pos,
    viewBox,
    yRefLabelText,
    xRefLabelText,
    isOutside,
    labelStyle,
    backgroundStyle,
}: CustomRefLabelProps): JSX.Element => {
    const theme = useTheme();

    const positionRef = (): number => {
        if (isOutside) return viewBox.width + 60;
        return viewBox.width - 10;
    };
    // ...
};
```

### Purpose
Renders a **custom label** on a Recharts `<ReferenceLine>`. Used for both horizontal (`pos="y"`) and vertical (`pos="x"`) reference lines.

### Two visual styles

| `refLineStyle` value | Appearance |
|---|---|
| `undefined` or `"text"` | Plain text with a painted stroke outline for legibility, optional background rect |
| `"chip"` | Text inside a rounded pill/chip shape (dark fill `#424e54`, white text) |

### `positionRef()` helper
Positions the label either **outside** the chart area (beyond the right edge) or **inside** (near the right edge).

### `pos` prop
- `"y"` → label is placed on a horizontal reference line (positioned to the right)
- `"x"` → label is placed on a vertical reference line (positioned above/below the line)

### `backgroundStyle` prop
Allows the caller to fully customise the background rectangle: `fill`, `fillOpacity`, `stroke`, `strokeWidth`, `strokeOpacity`, `rx`, `ry`, `width`, `height`.

---

## 5. Utility — `handleLegendClick`

```tsx
const handleLegendClick = (
    dataKey: string | boolean,
    disable: string[],
    setDisable: React.Dispatch<React.SetStateAction<string[]>>
): void => {
    if (_.includes(disable, dataKey)) {
        setDisable([...disable.filter((obj) => obj !== dataKey)]);
    } else {
        // @ts-ignore
        setDisable([...disable, dataKey]);
    }
};
```

### Purpose
Toggles a bar's `dataKey` in and out of the `disable` array.  
- If the key is already disabled → **remove it** (re-enable the bar).
- If the key is not disabled → **add it** (hide the bar).

### Usage
Called by both `CheckboxLegend` and `CircleLegend` when the user clicks a legend item. The `disable` array is checked in the main render to filter which `<Bar>` elements are rendered.

> **Note:** The `// @ts-ignore` suppresses a TypeScript error because `dataKey` can be `string | boolean` but `disable` is `string[]`. In practice the legend always passes a `string`.

---

## 6. Sub-component — `CheckboxLegend`

```tsx
const CheckboxLegend = ({
    payload,
    disable,
    checked,
    handleLegendChange,
    setDisable,
}: CheckboxLegendProps): JSX.Element => (
    <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-start', paddingBottom: '30px' }}>
        {payload.map((entry, index) => {
            const { dataKey, color } = entry;
            return (
                <Box key={dataKey} sx={{ ... }}>
                    <Checkbox
                        checked={checked ? checked[index] : false}
                        name={dataKey}
                        sx={{ color, '&.Mui-checked': { color: { color } }, ... }}
                        onClick={() => {
                            handleLegendClick(dataKey, disable, setDisable);
                            if (handleLegendChange) handleLegendChange(index);
                        }}
                    />
                    <Typography sx={{ fontWeight: 400, fontSize: '16px' }}>{dataKey}</Typography>
                </Box>
            );
        })}
    </Box>
);
```

### Purpose
Renders a row of **MUI Checkboxes** as a legend, one per bar series.

### Props
| Prop | Type | Description |
|---|---|---|
| `payload` | `Array<{ dataKey, color, value }>` | One entry per bar series |
| `disable` | `string[]` | Currently hidden bar keys |
| `checked` | `boolean[]` | Controlled checked state array |
| `handleLegendChange` | `(index) => void` | Optional callback when checked state changes |
| `setDisable` | `Dispatch` | State setter to update the disabled list |

### Behaviour
Clicking a checkbox calls `handleLegendClick` (toggles the series visibility) and optionally calls `handleLegendChange` (updates the `checked` boolean array for the checkbox visual state).

---

## 7. Sub-component — `CircleLegend`

```tsx
const CircleLegend = ({ payload, disable, setDisable, handleLegendChange }: CircleLegendProps): JSX.Element => (
    <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', paddingBottom: '16px', gap: '24px' }}>
        {payload.map((entry, index) => {
            const { dataKey, color } = entry;
            const isDisabled = disable.includes(dataKey);
            return (
                <Box
                    key={dataKey}
                    sx={{ ..., opacity: isDisabled ? 0.5 : 1 }}
                    onClick={() => {
                        handleLegendClick(dataKey, disable, setDisable);
                        if (handleLegendChange) handleLegendChange(index);
                    }}
                >
                    <Box sx={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: color }} />
                    <Typography sx={{ fontWeight: 400, fontSize: '16px' }}>{dataKey}</Typography>
                </Box>
            );
        })}
    </Box>
);
```

### Purpose
Renders a row of **coloured circle dots** as a simpler, clickable legend (default legend type).

### Difference from `CheckboxLegend`
| Feature | `CheckboxLegend` | `CircleLegend` |
|---|---|---|
| Indicator | MUI `<Checkbox>` | 12 × 12 px coloured circle |
| Disabled visual | Checkbox unchecked | `opacity: 0.5` on the whole item |
| Controlled state | Yes (`checked` prop) | No (purely driven by `disable` array) |

---

## 8. Sub-component — `XChannelValueLabel`

```tsx
const XChannelValueLabel = ({ x, y, payload, channelFont }: XChannelValueLabelProps): JSX.Element => (
    <foreignObject x={x - 12} y={y} width="100px" height="417px">
        <ChannelValue
            value={payload.value}
            fontSize={channelFont}
            unitSpace="show"
            justify-content="flex-start"
            flex-wrap="wrap"
            placeholder={undefined}
            onPointerEnterCapture={undefined}
            onPointerLeaveCapture={undefined}
        />
    </foreignObject>
);
```

### Purpose
Custom tick renderer for the **X-axis** of a **vertical** bar chart. Renders the tick value using the Brightlayer `ChannelValue` component inside a `<foreignObject>` so HTML/React content can appear inside the SVG chart.

### Why `<foreignObject>`?
Recharts axes are SVG-based. `ChannelValue` is a React/HTML component. `<foreignObject>` is the SVG mechanism for embedding HTML content inside an SVG element.

### `height="417px"`
Tall enough to prevent text clipping even for multi-line or wrapped values. The `width="100px"` constrains horizontal overflow.

---

## 9. Sub-component — `YChannelValueLabel`

```tsx
const YChannelValueLabel = ({ y, payload, yAxisUnit, channelFont }: YChannelValueLabelProps): JSX.Element => {
    const labelHeight = 20;
    const ypos = y - labelHeight / 2;
    return (
        <foreignObject x="0" y={ypos} width="60px" height={`${labelHeight}px`}>
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', width: '100%', height: '100%' }}>
                <ChannelValue
                    value={payload.value}
                    units={yAxisUnit}
                    fontSize={channelFont}
                    unitSpace="auto"
                    placeholder={undefined}
                    onPointerEnterCapture={undefined}
                    onPointerLeaveCapture={undefined}
                />
            </Box>
        </foreignObject>
    );
};
```

### Purpose
Custom tick renderer for the **Y-axis** of a **vertical** bar chart. Vertically centres each tick label by offsetting `y` by half the label height (`y - labelHeight / 2`). Renders value + unit using `ChannelValue` right-aligned inside a fixed 60 px wide `<foreignObject>`.

---

## 10. Sub-component — `HorizontalXValueLabel`

```tsx
const HorizontalXValueLabel = ({ x, y, payload, yAxisUnit, channelFont }: HorizontalXValueLabelProps): JSX.Element => (
    <foreignObject x={x - 30} y={y} width="80px" height="30px">
        <ChannelValue
            value={payload.value}
            units={yAxisUnit}
            fontSize={channelFont}
            unitSpace="auto"
            placeholder={undefined}
            onPointerEnterCapture={undefined}
            onPointerLeaveCapture={undefined}
        />
    </foreignObject>
);
```

### Purpose
Custom tick renderer for the **X-axis** (numeric/value axis) of a **horizontal** bar chart. Centred horizontally by shifting left by 30 px. Shows unit suffix via `yAxisUnit`.

---

## 11. Sub-component — `HorizontalYCategoryLabel`

```tsx
const HorizontalYCategoryLabel = ({ x, y, payload, channelFont }: HorizontalYCategoryLabelProps): JSX.Element => (
    <foreignObject x={x - 100} y={y - 10} width="100px" height="30px">
        <ChannelValue
            value={payload.value}
            fontSize={channelFont}
            unitSpace="show"
            placeholder={undefined}
            onPointerEnterCapture={undefined}
            onPointerLeaveCapture={undefined}
        />
    </foreignObject>
);
```

### Purpose
Custom tick renderer for the **Y-axis** (category axis) of a **horizontal** bar chart. Each tick is a category label (e.g., a name or date). Positioned 100 px to the left of the tick mark and offset 10 px upward for vertical centering.

---

## 12. Sub-component — `MultiPointTooltipWithHeading`

```tsx
const MultiPointTooltipWithHeading = ({
    active,
    payload,
    xAxisKey,
    yAxisUnit,
    threshold,
    thresholdZones,
}: MultiPointTooltipWithHeadingProps): JSX.Element | null => {
    const theme = useTheme();
    const isDarkMode = theme.palette.mode === 'dark';

    if (active && payload?.length > 0) {
        return (
            <Box sx={{ /* card styles */ }}>
                {payload[0].payload[xAxisKey]}          {/* Heading: X-axis value */}
                {payload.map((line, index) => (
                    <Box key={line.color} sx={{ display: 'flex', flexDirection: 'row', padding: '5px 0px' }}>
                        <Box sx={{ /* colored circle */ }} />
                        <Box>{payload[index]?.name}</Box>
                        <Box sx={{ /* right-aligned value */ }}>
                            <ChannelValue value={...} units={yAxisUnit} ... />
                        </Box>
                    </Box>
                ))}
                {threshold !== undefined && !thresholdZones && (
                    <Box sx={{ /* threshold row */ }}>
                        <ThresholdIcon color={...} />
                        <Box>Threshold</Box>
                        <ChannelValue value={threshold} units={yAxisUnit} ... />
                    </Box>
                )}
            </Box>
        );
    }
    return null;
};
```

### Purpose
The **custom tooltip** shown when a user hovers over a bar. Renders as a floating card.

### Structure of the tooltip card

```
┌─────────────────────────────────┐
│  Monday                  ← heading (xAxisKey value)
│  ● Series A        45 kW  ← one row per bar series
│  ● Series B        30 kW
│  ⚠ Threshold       40 kW  ← only if threshold is set and no thresholdZones
└─────────────────────────────────┘
```

### Dark / light mode
Box shadow and background are sourced from `theme.palette` so the tooltip adapts to the active MUI theme.

### Threshold row suppression
If `thresholdZones` is provided, the single threshold row is hidden (zones already provide visual context on the chart itself).

### Returns `null`
When the tooltip is not active (`active === false`) or there is no data, nothing is rendered. This is the Recharts convention for custom tooltip components.

---

## 13. Main Component — `BarChart`

```tsx
export const BarChart: React.FC<BarChartProps> = (props) => { ... };
```

### 13.1 Props destructuring & derived state

```tsx
const {
    bars, xAxisKey, data, yAxisUnit, tooltip, legend,
    size = 'medium',
    xRefLineValue, yRefLineValue, yRefLabelText, xRefLabelText,
    yRefLineStyle, xRefLineStyle,
    negative,
    orientation = 'vertical',
    legendType = 'circle',
    threshold,
    thresholdColor = dataVisUnderlay.danger,
    thresholdZones,
    barGap = 4,
} = props;

const theme = useTheme();
const isDarkMode = theme.palette.mode === 'dark';
const colorPalette = isDarkMode ? dataVisDarkColors : dataVisLightColors;
const isHorizontal = orientation === 'horizontal';
const channelFont = size === 'large' ? 16 : 12;

const radiusArray: [number, number, number, number] = isHorizontal
    ? size === 'small' ? [0, 2, 2, 0] : [0, 3, 3, 0]
    : size === 'small' ? [2, 2, 0, 0] : [3, 3, 0, 0];
```

| Derived value | Logic |
|---|---|
| `colorPalette` | Switches between light/dark token arrays based on MUI theme mode |
| `isHorizontal` | `true` when `orientation === 'horizontal'` |
| `channelFont` | `16` for large, `12` for small/medium |
| `radiusArray` | Corner radii `[topLeft, topRight, bottomRight, bottomLeft]`; only the "cap" corners are non-zero |

---

### 13.2 `useState` hooks

```tsx
const [disable, setDisable]         = useState<string[]>([]);
const [checked, setChecked]         = useState([true, true, true, true]);
const [focusBar, setFocusBar]       = useState<number | null>(null);
const [mouseLeave, setMouseLeave]   = useState(true);
const [isHoveringBar, setIsHoveringBar] = useState(false);
```

| State | Type | Purpose |
|---|---|---|
| `disable` | `string[]` | Tracks which bar `dataKey` values are currently hidden via legend |
| `checked` | `boolean[]` | Mirrors the checked state for the `CheckboxLegend` (visual only) |
| `focusBar` | `number \| null` | Index of the currently active tooltip bar; used to dim other bars |
| `mouseLeave` | `boolean` | `true` when the mouse is outside the chart; prevents stale opacity state |
| `isHoveringBar` | `boolean` | Controls tooltip `visibility` — hides tooltip when not over a bar |

---

### 13.3 Event handlers

```tsx
const handleLegendChange = (index: number): void => {
    setChecked((prevChecked) => {
        const newStateCheck = [...prevChecked];
        newStateCheck[index] = !prevChecked[index];
        return newStateCheck;
    });
};
```

Flips the `checked` boolean at `index`. Used by `CheckboxLegend` to keep the checkbox visual in sync with the actual hidden-series state.

---

### 13.4 Tooltip JSX variable

```tsx
const tooltipon = tooltip && (
    <Tooltip
        wrapperStyle={{ outline: 'none', visibility: isHoveringBar ? 'visible' : 'hidden' }}
        cursor={false}
        filterNull
        content={
            <MultiPointTooltipWithHeading
                active={false}
                payload={[]}
                xAxisKey={xAxisKey || ''}
                yAxisUnit={yAxisUnit || ''}
                threshold={threshold}
                thresholdColor={thresholdColor}
                thresholdZones={thresholdZones}
            />
        }
    />
);
```

- Only rendered when `tooltip={true}`.
- `visibility: isHoveringBar ? 'visible' : 'hidden'` means the tooltip only appears when the cursor is directly over a bar (not just anywhere in the chart area).
- `cursor={false}` disables Recharts' default cursor highlight rectangle.

---

### 13.5 Legend payload & sizing

```tsx
const tickInterval = Number(size === 'large' ? 0 : size === 'medium' ? 1 : 2);

const legendPayload = bars.map((bar, index) => ({
    dataKey: bar.dataKey,
    color: bar.fill || bar.stroke || colorPalette[index % colorPalette.length],
    value: bar.dataKey,
}));

const maxHeight = size === 'large' ? 520 : size === 'medium' ? 355 : 255;
```

| Variable | Purpose |
|---|---|
| `tickInterval` | Controls how many X-axis ticks are skipped; `0` = every tick, `1` = every other, `2` = every third |
| `legendPayload` | Builds the data structure the legend components consume, resolving bar color with fill → stroke → palette fallback |
| `maxHeight` | Sets the `ResponsiveContainer` height |

---

### 13.6 Return JSX — Legend

```tsx
<Box data-testid="bar">
    <Box className={`${size}Axis`} sx={{ maxWidth: size === 'large' ? 960 : size === 'medium' ? 420 : 320 }}>
        {legend && (
            legendType === 'circle'
                ? <CircleLegend payload={legendPayload} disable={disable} setDisable={setDisable} handleLegendChange={handleLegendChange} />
                : <CheckboxLegend payload={legendPayload} disable={disable} setDisable={setDisable} checked={checked} handleLegendChange={handleLegendChange} />
        )}
```

- The outer `<Box data-testid="bar">` is used for automated testing.
- `className={`${size}Axis`}` applies a CSS class (`smallAxis`, `mediumAxis`, `largeAxis`) for size-specific overrides.
- Conditionally renders `CircleLegend` or `CheckboxLegend` based on `legendType`.

---

### 13.7 Return JSX — RechartsBarChart internals

```tsx
<ResponsiveContainer height={maxHeight}>
    <RechartsBarChart
        layout={isHorizontal ? 'vertical' : 'horizontal'}
        barCategoryGap="20%"
        barGap={barGap}
        barSize={24}
        data={data}
        stackOffset="sign"
        margin={{ right: 80, top: 18, left: isHorizontal ? 40 : 0 }}
        onMouseMove={(state) => {
            if (state?.isTooltipActive) {
                setFocusBar(state.activeTooltipIndex ?? null);
                setMouseLeave(false);
            } else {
                setFocusBar(null);
                setMouseLeave(true);
            }
        }}
    >
```

| Prop | Value | Reason |
|---|---|---|
| `layout` | `"vertical"` for horizontal bars, `"horizontal"` for vertical bars | Recharts uses opposite naming — `"vertical"` layout = bars grow left-to-right |
| `barCategoryGap` | `"20%"` | Space between bar groups as a percentage of category width |
| `barGap` | `barGap` prop (default `4`) | Pixel gap between bars within the same group |
| `barSize` | `24` | Fixed bar width/height in pixels |
| `stackOffset` | `"sign"` | Stacks positive values up and negative values down from the baseline |
| `margin.right` | `80` | Extra space on the right for the Y reference line label |

#### Threshold zone backgrounds (`<ReferenceArea>`)

```tsx
{thresholdZones?.map((zone, index) => (
    <ReferenceArea
        key={`threshold-zone-${index}`}
        y1={isHorizontal ? undefined : zone.min}
        y2={isHorizontal ? undefined : zone.max}
        x1={isHorizontal ? zone.min : undefined}
        x2={isHorizontal ? zone.max : undefined}
        fill={zone.color}
        fillOpacity={0.15}
        stroke="none"
    />
))}
```
Renders a semi-transparent coloured band behind the bars for each threshold zone. Rendered **before** `<CartesianGrid>` so the grid lines appear on top.

#### Threshold zone icons (`<ReferenceLine>` with `label`)

```tsx
{thresholdZones?.map((zone, index) =>
    zone.icon && (
        <ReferenceLine
            key={`threshold-zone-icon-${index}`}
            y={isHorizontal ? undefined : zone.max}
            x={isHorizontal ? zone.max : undefined}
            stroke="none"
            label={({ viewBox }) => (
                <foreignObject x={(viewBox.x || 0) + 4} y={(viewBox.y || 0) + 4} width={16} height={16}>
                    <Box sx={{ color: zone.color, '& svg': { width: 14, height: 14 } }}>
                        {zone.icon}
                    </Box>
                </foreignObject>
            )}
        />
    )
)}
```
Positions an optional icon at the top edge (`zone.max`) of each threshold zone using a zero-stroke `<ReferenceLine>` purely as a positioning vehicle.

#### Axis configuration

**Horizontal bar chart:**
```tsx
<XAxis type="number"   tick={<HorizontalXValueLabel  ... />} />
<YAxis type="category" tick={<HorizontalYCategoryLabel ... />} dataKey={xAxisKey} />
```

**Vertical bar chart — with negative values:**
```tsx
<XAxis dataKey={xAxisKey} tick={{ fill: '#424E54' }} />
<YAxis tick={<YChannelValueLabel ... />} />
```

**Vertical bar chart — standard:**
```tsx
<XAxis dataKey={xAxisKey} tick={<XChannelValueLabel ... />} />
<YAxis tick={<YChannelValueLabel ... />} />
```

When `negative={true}`, the X-axis uses a plain SVG `tick` (no `ChannelValue`) because the axis line doubles as the zero baseline and needs simpler styling.

---

### 13.8 Return JSX — Bars

```tsx
{bars
    .filter((bar) => !disable.includes(bar.dataKey))
    .map((bar, index, filteredBars) => {
        const originalIndex = bars.findIndex((b) => b.dataKey === bar.dataKey);

        // Round only the topmost bar in a stack
        const isTopOfStack = bar.stackId
            ? filteredBars.filter((b) => b.stackId === bar.stackId).pop()?.dataKey === bar.dataKey
            : true;
        const barRadius = isTopOfStack ? radiusArray : [0, 0, 0, 0];

        const barFill = bar.fill || bar.stroke || colorPalette[originalIndex % colorPalette.length];

        return (
            <Bar
                dataKey={bar.dataKey}
                stackId={bar.stackId}
                fill={barFill}
                radius={barRadius}
                onMouseEnter={() => setIsHoveringBar(true)}
                onMouseLeave={() => setIsHoveringBar(false)}
                shape={(shapeProps) => (
                    <ThresholdBarShape
                        {...shapeProps}
                        fill={barFill}
                        threshold={threshold}
                        thresholdColor={thresholdColor}
                        value={shapeProps.payload?.[bar.dataKey] || shapeProps.value}
                        radius={barRadius}
                        isHorizontal={isHorizontal}
                        strokeWidth={bar.stackId ? 2 : 0}
                    />
                )}
            >
                {data.map((entry, idx) => (
                    <Cell
                        opacity={focusBar !== idx || mouseLeave ? '100%' : '70%'}
                        key={`${entry[xAxisKey || '']}${bar.dataKey}`}
                    />
                ))}
            </Bar>
        );
    })}
```

#### Key logic explained

| Logic | Explanation |
|---|---|
| `.filter(!disable.includes)` | Hides bars whose `dataKey` is in the `disable` array (legend toggle) |
| `originalIndex` via `findIndex` | Preserves consistent color assignment even after filtering |
| `isTopOfStack` | Only the last bar in a stack group gets rounded corners — prevents mid-stack bars having a visible gap from rounded corners |
| Color resolution | `fill` → `stroke` (backwards compat) → `colorPalette[index]` |
| `shape` prop | Overrides Recharts' default bar shape with `ThresholdBarShape` |
| `strokeWidth={bar.stackId ? 2 : 0}` | Passes `2` as the stacked-bar gap for `ThresholdBarShape` |
| `<Cell opacity>` | `70%` opacity on the active bar; all others stay at `100%`. When mouse leaves (`mouseLeave=true`) all bars return to full opacity |

---

### 13.9 Return JSX — Reference Lines

#### X-axis reference line (vertical line)
```tsx
<ReferenceLine
    x={String(xRefLineValue).length === 0 ? 'Fri' : xRefLineValue}
    stroke={theme.palette.text.primary}
    label={<CustomRefLabel refLineStyle={xRefLineStyle || ''} pos="x" xRefLabelText={xRefLabelText} ... />}
/>
```
Draws a vertical line at `xRefLineValue`. Falls back to `'Fri'` if the value is an empty string (guard against blank prop).

#### Y-axis reference line (horizontal line) — negative mode
```tsx
{negative
    ? <ReferenceLine y={0} stroke="black" ifOverflow="visible" />
    : <ReferenceLine
          y={yRefLineValue}
          stroke={theme.palette.text.primary}
          ifOverflow="visible"
          label={<CustomRefLabel pos="y" refLineStyle={yRefLineStyle || ''} yRefLabelText={yRefLabelText} ... />}
      />
}
```
When `negative={true}`, a zero-line is always drawn in black (the baseline for negative bars). Otherwise, the customisable reference line is drawn at `yRefLineValue`.

#### Threshold reference line
```tsx
{threshold !== undefined && (
    <ReferenceLine
        y={isHorizontal ? undefined : threshold}
        x={isHorizontal ? threshold : undefined}
        stroke={theme.palette.text.primary}
        strokeWidth={1}
        ifOverflow="visible"
        label={
            <CustomRefLabel
                refLineStyle="text"
                pos="y"
                isOutside={false}
                yRefLabelText={`${threshold}${yAxisUnit ? ` ${yAxisUnit}` : ''}`}
                backgroundStyle={{ fill: theme.palette.background.paper, fillOpacity: 1, width: 40, height: 12 }}
                ...
            />
        }
    />
)}
```
Draws a line at the threshold value with a small inline label showing the numeric threshold + unit. The white background rect (`theme.palette.background.paper`) prevents the label from being obscured by grid lines.

---

## 14. Types Reference

All types live in `types.tsx` in the same directory.

### `BarChartProps`

| Prop | Type | Default | Description |
|---|---|---|---|
| `bars` | `Array<{ dataKey, stackId?, stroke?, fill? }>` | required | Defines which data keys to plot as bars |
| `xAxisKey` | `string?` | — | Key in the data objects used for the X-axis (category) |
| `data` | `any[]` | required | Array of data objects |
| `yAxisUnit` | `string?` | — | Unit label appended to Y-axis values (e.g. `"kW"`) |
| `tooltip` | `boolean?` | — | Enable/disable custom tooltip |
| `legend` | `boolean?` | — | Show/hide legend |
| `legendType` | `'checkbox' \| 'circle'` | `'circle'` | Legend style |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | Controls height, font size, tick interval |
| `xRefLineValue` | `string?` | — | X position of vertical reference line |
| `yRefLineValue` | `number?` | — | Y position of horizontal reference line |
| `yRefLabelText` | `string?` | — | Label for the Y reference line |
| `xRefLabelText` | `string?` | — | Label for the X reference line |
| `yRefLineStyle` | `'text' \| 'chip'` | — | Visual style of Y reference line label |
| `xRefLineStyle` | `'text' \| 'chip'` | — | Visual style of X reference line label |
| `negative` | `boolean?` | — | Enables negative-value mode (zero baseline) |
| `orientation` | `'vertical' \| 'horizontal'` | `'vertical'` | Bar direction |
| `threshold` | `number?` | — | Value above which bars turn `thresholdColor` |
| `thresholdColor` | `string?` | `dataVisUnderlay.danger` | Color for the over-threshold portion of bars |
| `thresholdZones` | `ThresholdZone[]?` | — | Color-coded background zones on the chart |
| `barGap` | `number?` | `4` | Pixel gap between bars in a group |

### `ThresholdZone`

| Prop | Type | Description |
|---|---|---|
| `min` | `number` | Zone start value |
| `max` | `number` | Zone end value |
| `color` | `string` | Background color for the zone |
| `icon` | `React.ReactNode?` | Optional icon shown at the top of the zone |

### `ThresholdBarShapeProps`

| Prop | Type | Description |
|---|---|---|
| `x`, `y`, `width`, `height` | `number` | SVG position/dimensions provided by Recharts |
| `fill` | `string` | Bar fill color |
| `threshold` | `number?` | Threshold value |
| `thresholdColor` | `string?` | Color above threshold |
| `value` | `number` | Actual data value for this bar |
| `radius` | `[number, number, number, number]?` | Corner radii |
| `isHorizontal` | `boolean?` | Bar orientation |
| `strokeWidth` | `number?` | Gap size for stacked bars |

---

## Component Data Flow Diagram

```
BarChartProps
      │
      ▼
  BarChart (main)
      │
      ├─ legend ──────────► CircleLegend / CheckboxLegend
      │                           │
      │                     handleLegendClick()
      │                           │
      │                      disable[] state
      │                           │
      ├─ bars (filtered) ─────────┘
      │        │
      │        ▼
      │     <Bar shape={ThresholdBarShape}>
      │                    │
      │           getRoundedRectPath()
      │
      ├─ tooltip ─────────► MultiPointTooltipWithHeading
      │
      ├─ thresholdZones ──► <ReferenceArea> + <ReferenceLine> (icon)
      │
      ├─ threshold ───────► <ReferenceLine> (threshold line)
      │                   ► ThresholdBarShape (two-tone split)
      │
      ├─ xRefLineValue ───► <ReferenceLine x> + CustomRefLabel
      └─ yRefLineValue ───► <ReferenceLine y> + CustomRefLabel
```
