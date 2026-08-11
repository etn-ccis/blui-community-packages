# Chart Motion Specification (Q3 2026)

**Figma Source**: [Q3-2026 / Chart Motion](https://www.figma.com/design/SgTGLxtTGdN0PMSPBBnTJ1/Q3-2026?node-id=2573-550)
**DEV Ready**: 30 Sep | **Feasibility Sign-off**: 30 Aug

---

## Scope

Add entry animations and hover opacity effects to all 5 chart types:
- Bar Chart (Vertical + Paired)
- Line Chart
- Pie & Ring Chart
- Gauge Chart
- Sankey Diagram

---

## Design Tokens

| Token | Value |
|---|---|
| Stagger Delay Duration | `100ms` |
| Label Entry Duration | `200ms` |
| Bar Entry Duration | `500ms` |
| Data Entry Duration | `1000ms` |
| Data Entry Easing | `cubic-bezier(0.4, 0, 0.2, 1)` |
| Label Entry Easing | `linear` |

---

## Entry Animations

### Bar Chart (Vertical + Paired)

| Property | Value |
|---|---|
| Behavior | Each bar grows from 0 height to its actual value |
| Duration (per bar) | 500ms |
| Easing | `cubic-bezier(0.4, 0, 0.2, 1)` |
| Stagger | Sequential left → right, each bar starts 100ms after the previous |
| Total duration | `500ms + (numBars − 1) × 100ms` |

### Line Chart

| Property | Value |
|---|---|
| Behavior | Each line draws from left → right |
| Easing | `cubic-bezier(0.4, 0, 0.2, 1)` |
| Total duration | 1000ms |

### Pie & Ring Chart

| Property | Value |
|---|---|
| Behavior | Sweeps clockwise from 0° → 360° |
| Easing | `cubic-bezier(0.4, 0, 0.2, 1)` |
| Duration | 1000ms |
| Central value (Ring only) | Counts up from 0 → target value |
| Central value easing | `cubic-bezier(0.4, 0, 0.2, 1)` |
| Central value duration | 1000ms |
| Formatting | Numbers > 999 display with thousand separators |
| Total duration | 1000ms |

### Gauge Chart

| Property | Value |
|---|---|
| Behavior | Arc grows clockwise from 0° → actual value; central value counts up simultaneously |
| Filled arc easing | `cubic-bezier(0.4, 0, 0.2, 1)` |
| Filled arc duration | 1000ms |
| Central value | Counts up from 0 → target value |
| Central value easing | `cubic-bezier(0.4, 0, 0.2, 1)` |
| Central value duration | 1000ms |
| Formatting | Numbers > 999 display with thousand separators |
| Total duration | 1000ms |

### Sankey Diagram

| Property | Value |
|---|---|
| Behavior | Nodes + flows revealed progressively left → right (following data flow) |
| Node/flow easing | `cubic-bezier(0.4, 0, 0.2, 1)` |
| Node/flow duration | 1000ms |
| Labels | Fade in after node/flow animation completes |
| Label opacity | 0% → 100% |
| Label duration | 200ms |
| Label easing | `linear` |
| Total duration | 1200ms |

---

## Hover/Tap Opacity Effects

### Plot Area Hover (Desktop) / Tap (APP & HMI)

| Chart | Selected elements | Unselected elements |
|---|---|---|
| **Bar** | Original opacity | Dim to **50%** |
| **Line** | Original opacity | Dim to **30%** |
| **Pie/Ring** | Original opacity | Dim to **50%** |

### Legend Hover (Desktop) / Tap (APP & HMI)

| Chart | Selected legend | Unselected legends |
|---|---|---|
| **Bar** | Original opacity | Dim to **50%** |
| **Line** | Original opacity | Dim to **50%** |
| **Pie/Ring** | Original opacity | Dim to **50%** |

---

## Interaction States (per chart)

| State | Description |
|---|---|
| **Entry** | Animation plays on first render / mount |
| **Default** | Static resting state after entry animation completes |
| **Hover on Plot Area** | Tooltip visible + unselected elements dim (Desktop: hover, APP/HMI: tap) |
| **Hover on Legend** | Legend highlight + unselected elements dim (Desktop: hover, APP/HMI: tap) |

> **Note**: Gauge chart only has Entry + Default states — no hover interactions specified.
