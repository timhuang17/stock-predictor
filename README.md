# 📈 Stock Market Prediction Game

A fun and interactive web-based game where you predict whether stock prices will go up or down using real market data from Alpha Vantage API.

## 🎮 How to Play

1. **Enter a Stock Ticker**: Input any valid stock symbol (e.g., MSFT, AAPL, GOOGL)
2. **View Historical Data**: The game shows you 7 days of historical price data leading up to a randomly selected date
3. **Make Predictions**: Predict whether the stock price will go up or down the next day
4. **Track Your Score**: Earn points for correct predictions and see how well you can predict the market!
5. **Continue Playing**: Keep making predictions day by day to build your score

## 🚀 Features

- **Real Stock Data**: Uses Alpha Vantage API for authentic market data
- **Interactive Charts**: Beautiful line charts powered by Chart.js
- **Smart Date Selection**: Automatically selects random weekday dates (avoiding holidays)
- **Responsive Design**: Works great on desktop and mobile devices
- **Score Tracking**: Keep track of your prediction accuracy
- **Error Handling**: Validates stock tickers and handles API errors gracefully

## 🛠️ Technical Details

- **Frontend**: Pure HTML, CSS, and JavaScript (no frameworks required)
- **Charts**: Chart.js for interactive data visualization
- **API**: Alpha Vantage for real-time stock market data
- **Deployment**: GitHub Pages ready

## 🌐 Live Demo

This game is deployed on GitHub Pages. To deploy your own version:

1. Fork this repository
2. Go to Settings > Pages
3. Select "Deploy from a branch"
4. Choose "main" branch and "/ (root)" folder
5. Your game will be available at `https://yourusername.github.io/repository-name`

## 📋 Setup Instructions

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/stock-prediction-game.git
   cd stock-prediction-game
   ```

2. Open `index.html` in your browser or serve it using a local server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve .
   ```

3. The game is ready to play! No additional setup required.

## 🔑 API Configuration

The game uses Alpha Vantage API with the key `VASBOE0HS6X61LI0`. This is a demo key with limited requests per minute. For production use, consider:

1. Getting your own free API key from [Alpha Vantage](https://www.alphavantage.co/support/#api-key)
2. Replacing the API key in `script.js`
3. Implementing rate limiting for better user experience

## 🎯 Game Rules

- **Date Range**: Random start dates are selected between 1-100 days ago
- **Weekdays Only**: Only weekday dates are used (no weekends)
- **Holiday Avoidance**: Major US holidays are avoided when possible
- **Scoring**: +1 point for each correct prediction
- **Data Display**: Shows 7 days of historical data before the prediction point

## 🤝 Contributing

Feel free to contribute to this project! Some ideas for improvements:

- Add more sophisticated holiday detection
- Implement difficulty levels
- Add more chart types and indicators
- Include volume data in predictions
- Add leaderboard functionality
- Support for cryptocurrency or forex data

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## ⚠️ Disclaimer

This game is for educational and entertainment purposes only. It should not be used as financial advice or for actual trading decisions. Past performance does not guarantee future results.