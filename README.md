# SIP Calculator

A free SIP (Systematic Investment Plan) calculator for Indian investors built with Astro.js, TypeScript, and Chart.js.

## Features

✨ **Core Functionality**
- Calculate SIP returns with accurate formulas
- Step-up SIP support with progressive increases
- SIP vs Lump Sum comparison
- Year-wise growth breakdown table
- Interactive doughnut chart visualization
- Real-time calculations with continuous flow

🎨 **User Experience**
- Responsive mobile-first design
- Synchronized range + number inputs
- Accessibility-first (ARIA labels, semantic HTML)
- No layout shifts or breaking interruptions
- Smooth animations and transitions

⚡ **Performance**
- Static site generation (Astro)
- Lazy-loaded Chart.js
- Optimized bundle size
- Zero JavaScript bloat

## Getting Started

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view in browser.

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/           # Reusable Astro components
│   ├── Inputs.astro
│   ├── Results.astro
│   ├── GrowthChart.astro
│   ├── GrowthTable.astro
│   ├── Comparison.astro
│   ├── FAQ.astro
│   └── StepUpToggle.astro
├── layouts/             # Layout wrapper
│   └── Layout.astro
├── pages/               # Page components
│   └── index.astro
└── utils/               # Utilities
    ├── calculations.ts  # Pure SIP calculation functions
    ├── formatters.ts    # Currency formatting
    └── types.ts         # TypeScript types
```

## SIP Calculation Formula

The calculator uses the standard financial formula for SIP:

```
FV = P × [((1 + r)^n - 1) / r] × (1 + r)
```

Where:
- **FV** = Future Value
- **P** = Monthly Payment (SIP amount)
- **r** = Monthly Interest Rate (annual rate / 12 / 100)
- **n** = Total months (years × 12)

## Step-up SIP

Step-up SIP increases your monthly investment by a fixed percentage each year:

```
Year 1: ₹5,000/month
Year 2: ₹5,000 × 1.10 = ₹5,500/month
Year 3: ₹5,500 × 1.10 = ₹6,050/month
```

## Architecture

### Components
- **Inputs.astro**: Synchronized range + number inputs with real-time sync
- **Results.astro**: Display metric cards with live updates
- **GrowthChart.astro**: Lazy-loaded doughnut chart (Chart.js)
- **GrowthTable.astro**: Year-wise breakdown with expand/collapse
- **Comparison.astro**: SIP vs Lump Sum side-by-side
- **FAQ.astro**: Expandable FAQ section

### Utilities
- **calculations.ts**: Pure functions with validation and error handling
- **formatters.ts**: Indian currency formatting and number utilities
- **types.ts**: TypeScript interfaces

### Event Flow
1. User updates input → Inputs component emits `calculatorUpdate` event
2. Main page listens and updates state
3. Main page calls calculation functions
4. Results are dispatched via `chartUpdate` event
5. All components update simultaneously (no breaks)

## Accessibility

✅ ARIA labels on all inputs  
✅ Live regions for status updates  
✅ Semantic HTML structure  
✅ Keyboard navigation support  
✅ Color contrast compliance  
✅ Focus indicators  
✅ Screen reader friendly  

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

MIT

## Contributing

Contributions welcome! Please ensure:
- Tests pass: `npm test`
- Code is formatted: `npm run format`
- No lint errors: `npm run lint`
