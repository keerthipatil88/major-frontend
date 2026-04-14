# Smart Grid Control System Dashboard

A production-ready, full-stack Smart Grid Control System Dashboard built with modern web technologies. This is an enterprise-grade monitoring and management interface for intelligent electrical grid operations.

## Features

### 🎯 Core Features
- **Real-time Monitoring**: Live grid load tracking and visualization
- **Load Management**: Distribute power efficiently across zones
- **Security Center**: Monitor threats and manage encryption
- **Federated Learning**: Distributed AI model training
- **Zone Analysis**: Detailed metrics for each grid zone
- **Edge Nodes**: Monitor distributed computing infrastructure
- **Smart Alerts**: Real-time alerts with severity levels

### 🎨 Design Features
- Dark futuristic glassmorphism UI
- Animated smooth transitions and interactions
- Responsive design (desktop-first)
- Neon glowing elements
- Real-time data updates
- Professional data visualizations

### 📊 Data & Analytics
- Interactive Recharts visualizations
- Real-time simulated data updates
- Load trend analysis
- Device distribution tracking
- Model training metrics
- Anomaly detection feed

## Tech Stack

### Frontend
- **React 18** - UI library
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool
- **React Router DOM** - Client-side routing
- **Zustand** - State management
- **TailwindCSS** - Utility-first CSS
- **Framer Motion** - Animation library
- **Recharts** - React charting library
- **Lucide React** - Icon library

### Build & Development
- **Vite** - Modern build tool with HMR
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixes

## Project Structure

```
src/
├── components/
│   ├── layout/       # Layout components (Sidebar, navbar)
│   ├── cards/        # Dashboard card components
│   ├── charts/       # Chart components
│   ├── shared/       # Reusable UI components
│   ├── alerts/       # Alert components
│   ├── zones/        # Zone-specific components
│   ├── edgeNodes/    # Edge node components
│   └── tables/       # Table components
├── pages/            # Page components
│   ├── Overview.tsx
│   ├── LoadManagement.tsx
│   ├── SecurityCenter.tsx
│   ├── FederatedLearning.tsx
│   ├── ZoneAnalysis.tsx
│   ├── EdgeNodes.tsx
│   └── Alerts.tsx
├── store/            # Zustand state management
├── hooks/            # Custom React hooks
├── data/             # Mock data
├── utils/            # Utility functions
├── types/            # TypeScript types
├── App.tsx           # Root app component
├── main.tsx          # Entry point
└── index.css         # Global styles
```

## Installation

### Prerequisites
- Node.js >= 18.x
- npm >= 9.x or yarn >= 3.x

### Steps

1. **Navigate to project directory**
```bash
cd "major frontend"
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

The application will open automatically at `http://localhost:5173`

## Available Scripts

### Development
```bash
npm run dev          # Start Vite dev server with HMR
```

### Production
```bash
npm run build        # Build for production
npm run preview      # Preview production build locally
```

## Pages Overview

### 1. Overview
- Real-time grid status and metrics
- Load distribution across zones
- Device statistics
- AI insights summary
- System health indicators

### 2. Load Management
- Current load monitoring
- Peak load analysis
- Zone load distribution
- Hourly peak patterns
- Load balancing actions feed

### 3. Security Center
- Encryption status (Kyber-1024)
- Authentication methods
- Active threats monitoring
- Device security status
- Compliance information

### 4. Federated Learning
- Model accuracy tracking
- Device participation metrics
- Training progress monitoring
- Anomaly detection feed
- AI insights and recommendations

### 5. Zone Analysis
- Per-zone load and metrics
- Substation status monitoring
- Zone performance comparison
- Best performing zone highlighting
- Optimization recommendations

### 6. Edge Nodes
- Search and filter edge nodes
- Monitor node status and health
- CPU and memory usage tracking
- Model participation levels
- Federated learning participation

### 7. Alerts
- Real-time alert feed
- Severity-based filtering
- Alert acknowledgment
- Alert type statistics
- Alert guidelines and best practices

## Design System

### Color Palette
- **Primary Blue**: `#1E90FF`
- **Cyan**: `#00E5FF`
- **Green**: `#00D68F`
- **Purple**: `#8B5CF6`
- **Orange**: `#F59E0B`
- **Red**: `#EF4444`
- **Dark BG**: `#070B1A`
- **Card BG**: `#0E1838`

### Styling Approach
- TailwindCSS for utility classes
- Custom CSS for glassmorphism effects
- Framer Motion for animations
- Responsive design breakpoints

### Component Patterns
- Glassmorphic cards with backdrop blur
- Smooth hover lift animations
- Animated progress bars
- Status color indicators
- Gradient text and backgrounds

## State Management

The app uses Zustand for global state management:

```typescript
// Store includes:
- Grid metrics and cards
- Load data and trends
- Zone information
- Edge node statistics
- Alerts and threats
- Security metrics
- Federated learning metrics
- Actions for updating state
```

## Data Layer

The app uses mock data with simulated real-time updates:

- **Data Generation**: Mock data factory in `src/data/mockData.ts`
- **Simulated Updates**: Custom hook `useSimulatedDataUpdates()` for live data changes
- **Update Frequency**: 2-second intervals

## Responsive Design

- **Desktop**: Full feature experience
- **Tablet**: Adjusted layouts with touch-friendly controls
- **Mobile**: Simplified views with navigation adjustments

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Performance Optimizations

- Code splitting through Vite
- Lazy loading of routes
- Memoized components with React.memo
- Optimized re-renders with Zustand
- CSS-in-JS optimization
- Image and asset optimization

## Development Guidelines

### Adding New Pages
1. Create component in `src/pages/PageName.tsx`
2. Add route in `src/App.tsx`
3. Add menu item in `src/components/layout/Layout.tsx`
4. Follow existing component patterns

### Adding Components
1. Create in appropriate folder under `src/components/`
2. Use TypeScript interfaces for props
3. Apply glassmorphism styling
4. Add animations with Framer Motion

### State Updates
Use Zustand store actions:
```typescript
import { useDashboardStore } from './store'
const { updateAlerts, acknowledgeAlert } = useDashboardStore()
```

## Customization

### Change Theme Colors
Edit `tailwind.config.js` color definitions and rebuild.

### Modify Update Frequency
Edit interval in `useSimulatedDataUpdates()` hook (currently 2000ms).

### Update Mock Data
Modify `src/data/mockData.ts` to change initial data.

## Known Limitations

- Mock data is generated randomly - not persistent across sessions
- Real database integration would be needed for production use
- Some advanced features (email notifications, webhooks) are not implemented

## Future Enhancements

- Real-time WebSocket connections
- Database persistence
- User authentication
- Role-based access control
- Advanced analytics
- Machine learning model integration
- Mobile native app
- Dark/Light theme toggle

## Contributing

When contributing:
1. Follow existing code style
2. Use TypeScript for all new code
3. Add proper typing for all functions
4. Test responsive design
5. Maintain glassmorphism design consistency

## License

This project is provided as-is for educational and enterprise use.

## Support

For issues, questions, or feature requests, please create an issue in the repository.

---

**Version**: 1.0.0
**Last Updated**: 2024
**Maintained By**: Smart Grid Team
