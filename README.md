# Restaurant 3D - Modern Dining Experience

A modern restaurant website with interactive 3D food visualization, built with React, TypeScript, Three.js, and Tailwind CSS.

## Features

- 🍽️ **Interactive 3D Menu**: View dishes in stunning 3D with Three.js and React Three Fiber
- 🛒 **Shopping Cart**: Add items, adjust quantities, and manage your order
- 📅 **Reservation System**: Book tables with an intuitive form
- 💳 **Payment Integration**: Secure checkout process
- 🌍 **Multi-language Support**: English, French, and Arabic
- 🎨 **Dark/Light Theme**: Switch between themes seamlessly
- 📱 **Responsive Design**: Works perfectly on all devices
- 💾 **Local Storage**: Persistent cart and reservations

## Technology Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Three.js** - 3D graphics
- **@react-three/fiber** - React renderer for Three.js
- **@react-three/drei** - Useful helpers for React Three Fiber
- **Tailwind CSS** - Styling
- **React Router** - Navigation
- **i18next** - Internationalization
- **Sonner** - Toast notifications
- **date-fns** - Date utilities

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

```bash
npm run build
```

### Preview

```bash
npm run preview
```

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── 3d/             # 3D-related components
│   ├── MenuCard.tsx    # Menu item card
│   └── Navbar.tsx      # Navigation bar
├── contexts/           # React contexts
│   ├── AppContext.tsx  # Theme and language
│   └── CartContext.tsx # Shopping cart
├── data/               # Static data
│   └── menu.ts         # Menu items
├── i18n/               # Internationalization
│   ├── locales/        # Translation files
│   └── index.ts        # i18n configuration
├── pages/              # Page components
│   ├── HomePage.tsx
│   ├── MenuPage.tsx
│   ├── CartPage.tsx
│   └── ReservationPage.tsx
├── types/              # TypeScript types
├── App.tsx             # Main app component
└── main.tsx            # Entry point
```

## Features in Detail

### 3D Visualization

Each menu item can be viewed in 3D with interactive controls:
- Rotate by dragging
- Zoom with mouse wheel
- Different 3D models based on food category
- Realistic lighting and shadows

### Cart System

- Add/remove items
- Adjust quantities
- Real-time total calculation
- Persistent storage

### Reservation System

- Date and time selection
- Guest count
- Form validation
- Confirmation notifications

### Internationalization

Supports three languages:
- English (EN)
- French (FR)
- Arabic (AR) with RTL support

### Theme System

- Light and dark modes
- Smooth transitions
- Persistent preference

## License

MIT

## Author

Created with ❤️ for modern dining experiences
