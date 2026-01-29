# Daily Mix - Word Connection Game

A modern, interactive word association game built with React, TypeScript, and Vite. Challenge your brain by finding groups of four related words!

![Daily Mix Game](public/screenshot.png) <!-- You might want to add a screenshot here later -->

## 🎮 How to Play

1. **Find Groups**: Look at the grid of 16 words.
2. **Select 4 Words**: Tap or click to select words that share a common theme or category.
3. **Submit**: Press the "Submit" button to check your guess.
4. **Lives**: You have 6 lives. Incorrect guesses cost 1 life.
5. **Win**: Find all 4 groups to win!

### Features

- 🎯 **Engaging Gameplay**: Inspired by popular word connection games.
- 📱 **Fully Responsive**: Optimized for both mobile and desktop play.
- ✨ **Rich Animations**: Smooth transitions and effects using Framer Motion.
- 🎉 **Celebration Effects**: Confetti showers when you solve the puzzle!
- 🎨 **Modern UI**: Clean, glassmorphism-inspired design with Tailwind CSS.
- 🚦 **Smart Feedback**: Toast notifications for correct/incorrect guesses and "one away" hints.

## 🛠️ Built With

- **[React 19](https://react.dev/)** - The library for web and native user interfaces.
- **[Vite](https://vitejs.dev/)** - Next Generation Frontend Tooling.
- **[TypeScript](https://www.typescriptlang.org/)** - For type-safe code.
- **[Tailwind CSS 4](https://tailwindcss.com/)** - Utility-first CSS framework.
- **[Framer Motion](https://www.framer.com/motion/)** - Production-ready motion library for React.
- **[Lucide React](https://lucide.dev/)** - Beautiful & consistent icons.
- **[Canvas Confetti](https://www.npmjs.com/package/canvas-confetti)** - For that winning feeling!

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/daily-mix-game.git
   cd daily-mix-game
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## 🏗️ Project Structure

```
src/
├── components/   # Reusable UI components (Button, Card, etc.)
├── screens/      # Main game screens (Game, Menu, Instructions)
├── types/        # TypeScript definitions
├── utils/        # Helper functions
├── App.tsx       # Main application component
└── index.css     # Global styles and Tailwind imports
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).

---

Made with ❤️ using React and Tailwind CSS.
