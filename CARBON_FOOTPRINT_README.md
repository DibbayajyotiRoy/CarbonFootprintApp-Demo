# Carbon Footprint Tracker

A React Native app for tracking and analyzing your daily carbon footprint with AI-powered insights.

## Features

- **Dashboard**: View your daily carbon emissions across travel, food, and energy categories
- **Voice Input**: Describe your activities using natural speech (simulated Gemini STT)
- **Bill Scanning**: Extract energy usage from utility bills (simulated Gemini Vision OCR)
- **Travel Tracking**: Log your daily commute and trips with automatic emission calculations
- **Food Tracking**: Track meals and groceries with emission factor analysis
- **AI Insights**: Get personalized tips to reduce your environmental impact
- **Data Analytics**: View trends, comparisons, and weekly progress

## Tech Stack

- **Frontend**: React Native with Expo
- **Navigation**: Expo Router
- **Storage**: AsyncStorage for local data persistence
- **UI**: Custom components with Inter font styling
- **AI Integration**: Simulated Gemini API calls for OCR, NLP, and insights

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm start
```

3. Run on your preferred platform:
```bash
npm run android     # for Android
npm run ios         # for iOS
npm run web         # for web
```

## Project Structure

```
src/
├── app/                    # Expo Router screens
│   ├── (tabs)/            # Main tab navigation
│   ├── add/               # Add emissions screens
│   ├── scan/              # Scanning screens
│   └── voice.tsx          # Voice input screen
├── components/
│   └── common/            # Reusable UI components
├── contexts/              # React contexts
├── hooks/                 # Custom hooks
├── services/              # Storage and data services
├── types/                 # TypeScript type definitions
└── utils/                 # Utility functions
```

## Design System

- **Typography**: Inter font with -5 letter spacing
- **Colors**: Neutral base palette with electric green (#10b981) accent
- **Components**: Rounded-2xl cards with soft shadows
- **Interactions**: Smooth animations and micro-interactions

## Mock Features

Currently includes simulated versions of:
- Gemini Vision OCR for bill scanning
- Gemini STT for voice transcription
- Gemini NLP for food item extraction
- Emission calculations based on IPCC data

## Future Enhancements

- Real Gemini API integration
- Cloud storage for data sync
- Social features and challenges
- More detailed analytics
- Community benchmarks
- Integration with IoT devices

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## License

This project is licensed under the MIT License.