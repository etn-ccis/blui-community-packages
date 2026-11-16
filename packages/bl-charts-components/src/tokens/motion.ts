export const chartMotion = {
    duration: {
        staggerDelay: 100,
        labelEntry: 200,
        barEntry: 500,
        dataEntry: 1000,
    },
    easing: {
        dataEntry: 'cubic-bezier(0.4, 0, 0.2, 1)',
        labelEntry: 'cubic-bezier(0, 0, 1, 1)',
    },
    hover: {
        bar: { unselectedOpacity: 0.5 },
        line: { unselectedOpacity: 0.3 },
        pie: { unselectedOpacity: 0.5 },
        legend: { unselectedOpacity: 0.5 },
        heatmap: { unselectedOpacity: 0.1 },
        node: { unselectedOpacity: 0.2 },
        flow: { unselectedOpacity: 0.2 },
    },
} as const;

/** Exact data-entry bezier for renderers that accept easing functions rather than CSS strings. */
export const dataEntryEasing = (progress: number): number => {
    if (progress <= 0) return 0;
    if (progress >= 1) return 1;
    // Solve x(t) for the shared cubic-bezier(0.4, 0, 0.2, 1), then evaluate y(t).
    let lower = 0;
    let upper = 1;
    for (let iteration = 0; iteration < 24; iteration += 1) {
        const t = (lower + upper) / 2;
        const x = 3 * (1 - t) ** 2 * t * 0.4 + 3 * (1 - t) * t ** 2 * 0.2 + t ** 3;
        if (x < progress) lower = t;
        else upper = t;
    }
    const t = (lower + upper) / 2;
    return 3 * (1 - t) * t ** 2 + t ** 3;
};

// cubic-bezier(0.4, 0, 0.2, 1) approximation for JS-driven animations
export const cubicBezierEaseInOut = (t: number): number => {
    if (t <= 0) return 0;
    if (t >= 1) return 1;
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
};
