# Germanic Calendar

[![Calendar tests](https://github.com/JustinJohnston/germanic-calendar/actions/workflows/tests.yml/badge.svg?branch=main&event=push)](https://github.com/JustinJohnston/germanic-calendar/actions/workflows/tests.yml)

An astronomy-driven web application that reconstructs traditional Germanic lunisolar time reckoning using a custom JavaScript astronomy engine, historical research, and a React-based user interface.

**[View Germanic Calendar](https://germaniccalendar.com/)**

![Germanic Calendar dashboard](src/assets/screenshot.png)

## About the Project

The Germanic Calendar is an independent research and software development project exploring how traditional Germanic time reckoning can be reconstructed through historical evidence and modern astronomical calculations.

Rather than relying on a fixed calendar or an external astronomy API, the application calculates astronomical events and interprets them through a dedicated calendar engine. Calendar dates are determined dynamically according to lunar cycles, solar events, geographical location, and historically informed reckoning rules.

The project combines historical research, mathematical programming, software architecture, and frontend development.

## License

Copyright © 2026 Justin Johnston. All rights reserved.

This repository is publicly available for viewing and evaluation. Public availability does not constitute permission to reuse, modify, or redistribute the original source code or other copyrighted materials.

See the [LICENSE](./LICENSE) file for details.

Third-party materials remain subject to their respective licenses.

## Features

- Real-time lunar phase and illumination calculations
- Solar and lunar position calculations
- Sunrise, sunset, and twilight calculations
- Lunar crescent visibility prediction using the Yallop method
- Location-dependent night, week, month, and year reckoning
- Dynamic lunisolar intercalation
- Solstice and equinox calculations
- Automatic and user-initiated browser geolocation
- Geographic city and postal code search
- Local geographic time zone resolution
- Persistent location preferences across browser sessions
- Client-side geocoding search caching
- Automatic calendar data refresh
- Responsive, component-based user interface


## Technology Stack

| Technology | Purpose |
| --- | --- |
| JavaScript (ES Modules) | Astronomy and calendar engines |
| React | Component-based user interface |
| Vite | Development environment and build tooling |
| Bootstrap | Responsive layout |
| CSS3 | Custom styling |
| Vitest | Automated testing |
| ESLint | Static code analysis |
| GitHub Actions | Continuous integration |
| Open-Meteo Geocoding API | City and postal code searches |
| @photostructure/tz-lookup | Local geographic time zone resolution |
| Web Storage API | Persistent location storage and search caching |
| Netlify | Application hosting |

## Application Architecture

The application separates physical astronomical calculations, calendar interpretation, data formatting, and presentation into distinct layers.

```mermaid
flowchart TD
    A["Astronomy Engine<br/>Astronomy.js"]

    subgraph Calendar["Calendar Engine"]
        B["Calendar.js"]
        B --- N["Night.js"]
        B --- W["Week.js"]
        B --- M["Month.js"]
        B --- Y["Year.js"]
    end

    C["Data Formatting Layer<br/>GermanicCalendarUI.js"]
    D["React User Interface<br/>App.jsx + Components"]

    A --> B
    B --> C
    C --> D
```

### Astronomy Engine

The custom, primarily Meeus-based astronomy engine operates independently of the Germanic calendar system.

It provides:

- Solar and lunar coordinates
- Julian date conversions and Delta T calculations
- Lunar phases, illumination, and lunation tracking
- Solar and lunar events
- Seasonal events
- Yallop crescent visibility calculations

This separation allows the astronomy engine to be reused in other applications without introducing dependencies on culturally specific calendar rules.

### Calendar Engine

The calendar engine interprets astronomical data through a modular reckoning system.

| Module | Responsibility |
| --- | --- |
| Calendar.js | Public calendar interface and data orchestration |
| Night.js | Night boundaries and astronomical event assignment |
| Week.js | Weekday and week reckoning |
| Month.js | Lunar month construction, regulation, and synchronization |
| Year.js | Year construction, intercalation, month names, and seasonal observances |

### Presentation Layer

The presentation layer formats the calculated data and supplies it to React components for display.

This architecture keeps astronomical calculations and calendar rules independent of interface design.

## Testing and Validation

The project uses Vitest to test astronomical calculations, calendar rules, boundary conditions, and integration between application layers.

Testing includes:

- Published Yallop crescent visibility examples
- Lunar month construction and continuity
- Year transitions and intercalation
- Time zone and geographical differences
- High-latitude and polar conditions
- Astronomical event assignment
- Regression and integration testing

A documented reconciliation of the production calendar against its established reference sequence covers 175 years (2025–2199) and 63,934 nights, with zero discrepancies reported in the last verification.

See [TESTING.md](TESTING.md) for testing procedures and validation details.

## Getting Started

### Prerequisites

- Node.js 24
- npm

### Installation

Clone the repository:

    git clone https://github.com/JustinJohnston/germanic-calendar.git

Navigate to the project directory:

    cd germanic-calendar

Install dependencies:

    npm ci

Start the development server:

    npm run dev

### Available Commands

| Command | Description |
| --- | --- |
| npm run dev | Start the development server |
| npm run build | Generate a production build |
| npm run preview | Preview the production build |
| npm run lint | Run ESLint |
| npm test | Run tests in watch mode |
| npm run test:run | Run the automated test suite |

## Documentation

- [Testing and Validation](TESTING.md)
- [Yallop Crescent Visibility Implementation](src/docs/Yallop.md)
- [Application Architecture](src/docs/Architecture.md)

## Project Status

This project is under active development. Calendar rules, astronomical calculations, and interface features continue to be refined as research and technical validation progress.

The calendar represents a research-based reconstruction of traditional Germanic time reckoning rather than a definitive reproduction of a single historically attested calendar system.