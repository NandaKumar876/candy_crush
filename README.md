# 🍬 Candy Crush Game

A modern, web-based Candy Crush-style match-3 puzzle game built with HTML, CSS, and JavaScript.

![Candy Crush Game](https://img.shields.io/badge/Game-Candy%20Crush-purple) ![HTML](https://img.shields.io/badge/HTML-5-orange) ![CSS](https://img.shields.io/badge/CSS-3-blue) ![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow)

## 🎮 Features

- **Classic Match-3 Gameplay**: Match 3 or more candies of the same type to clear them
- **Beautiful UI**: Modern glassmorphism design with smooth animations
- **Multiple Candy Types**: 6 different candy emojis (🍬🍭🍪🍰🧁🍫)
- **Level System**: Progressive difficulty with increasing targets
- **Power-ups**: 
  - 💡 Hint system to suggest moves
  - 🔀 Shuffle button to rearrange candies
  - ⏸️ Pause functionality
- **Responsive Design**: Works on desktop and mobile devices
- **Smooth Animations**: Candy falling, matching, and special effects

## 🚀 How to Play

1. **Objective**: Match 3 or more candies of the same type to clear them and score points
2. **Controls**: 
   - Click on a candy to select it, then click an adjacent candy to swap
   - Or drag from one candy to an adjacent one
3. **Scoring**: Each matched candy gives you 10 points
4. **Moves**: You have limited moves to reach the target score
5. **Level Progression**: Complete levels by reaching the target score

## 🎯 Game Mechanics

- **Matching**: Horizontal and vertical matches of 3+ candies
- **Gravity**: Candies fall down to fill empty spaces
- **New Candies**: Random candies appear at the top
- **Chain Reactions**: Multiple matches can occur in sequence
- **Special Animations**: Visual feedback for matches and falling candies

## 🛠️ Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/thamothara7/CandyCrush.git
   cd CandyCrush
   ```

2. **Open the game**:
   - Simply open `index.html` in your web browser
   - Or use a local server for development:
     ```bash
     # Using Python
     python -m http.server 8000
     
     # Using Node.js
     npx serve .
     ```

3. **Start playing**:
   - Navigate to `http://localhost:8000` (if using a server)
   - Or open `index.html` directly in your browser

## 📱 Browser Compatibility

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile browsers

## 🎨 Customization

The game is built with modular CSS and JavaScript, making it easy to customize:

- **Colors**: Modify the candy colors in `style.css`
- **Board Size**: Change the grid dimensions in `script.js`
- **Candy Types**: Add or modify emojis in the `candyTypes` array
- **Animations**: Adjust timing and effects in CSS animations

## 🏗️ Project Structure

```
CandyCrush/
├── index.html          # Main HTML structure
├── style.css           # Styling and animations
├── script.js           # Game logic and interactions
└── README.md           # Project documentation
```

## 🎮 Controls

| Action | Control |
|--------|---------|
| Select Candy | Click |
| Swap Candies | Click adjacent candy or drag |
| Get Hint | Click 💡 Hint button |
| Shuffle | Click 🔀 Shuffle button |
| Pause/Resume | Click ⏸️ Pause or press ESC |

## 🏆 Game Features

### Levels & Progression
- Start with 30 moves and 5000 target score
- Each level increases target score by 2000
- Moves increase by 5 each level

### Special Effects
- **Pulse Animation**: Matching candies pulse before disappearing
- **Falling Animation**: New candies fall from the top
- **Hover Effects**: Smooth brightness changes on hover
- **Selection Highlight**: Glowing border for selected candies

## 🤝 Contributing

Contributions are welcome! Feel free to:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🎯 Future Enhancements

- [ ] Sound effects and background music
- [ ] More candy types and special candies
- [ ] High score tracking with localStorage
- [ ] Multiplayer mode
- [ ] More challenging levels
- [ ] Achievement system

## 🐛 Known Issues

- None currently reported

## 💡 Tips for Players

1. Look for potential matches before making moves
2. Try to create matches that will cause chain reactions
3. Use hints strategically when stuck
4. Save shuffle for when you're really stuck
5. Plan ahead for bigger matches

---

**Enjoy playing Candy Crush! 🍭**

Made with ❤️ by [thamothara7](https://github.com/thamothara7)
