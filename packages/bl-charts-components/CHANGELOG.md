# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

# v2.0.0 (Unreleased)

### Added

- `GaugeChart` — gauge chart for visualizing a value against a range.
- `SankeyDiagram` — Sankey flow diagram.
- `LineBarComposedChart` — composed chart combining line and bar series.

### Changed

- Updated `BarChart`, `LineChart`, and `PieChart` with design and usability improvements.
- Added style customization via `sx` and `classes` props and empty state content to existing charts.
- Updated the props API across chart components.
- Upgraded peer dependencies to React 19, MUI 9, and Recharts 3.

# v1.0.0 (April 29, 2025)

### Added

- Initial release of `@blui-community/bl-charts-components`.
- Chart components built on Recharts and Material UI (MUI):
    - `BarChart` — vertical, horizontal, stacked, and paired bar charts.
    - `LineChart` — line charts with reference lines and thresholds.
    - `PieChart` — pie and ring charts with configurable legends and tooltips.
- `TimeSelector` — shared data-granularity selection control.
- `DataManipulation` utilities for preparing chart data.