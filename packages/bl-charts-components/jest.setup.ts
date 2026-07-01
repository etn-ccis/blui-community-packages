// Tell React 18 that this is a test environment (required for act() to work synchronously)
(globalThis as any).IS_REACT_ACT_ENVIRONMENT = true;

// Polyfill ResizeObserver — not available in jsdom
global.ResizeObserver = class ResizeObserver {
    observe(): void {}
    unobserve(): void {}
    disconnect(): void {}
};

// Polyfill matchMedia — required by some MUI internals
Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: (query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: () => {},
        removeEventListener: () => {},
        dispatchEvent: () => false,
    }),
});
