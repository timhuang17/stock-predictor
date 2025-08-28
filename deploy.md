# Deployment Instructions for GitHub Pages

## Quick Deployment Steps

1. **Create a new repository on GitHub**
   - Go to [GitHub](https://github.com) and create a new repository
   - Name it something like `stock-prediction-game`
   - Make it public (required for GitHub Pages)

2. **Upload your files**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Stock Market Prediction Game"
   git branch -M main
   git remote add origin https://github.com/yourusername/stock-prediction-game.git
   git push -u origin main
   ```

3. **Enable GitHub Pages**
   - Go to your repository settings
   - Scroll down to "Pages" section
   - Under "Source", select "Deploy from a branch"
   - Choose "main" branch and "/ (root)" folder
   - Click "Save"

4. **Access your game**
   - Your game will be available at: `https://yourusername.github.io/stock-prediction-game`
   - It may take a few minutes for the deployment to complete

## Files Included

- `index.html` - Main game interface
- `styles.css` - Styling and responsive design
- `script.js` - Game logic and API integration
- `README.md` - Documentation
- `.gitignore` - Git ignore rules

## Features Implemented

✅ Real stock data from Alpha Vantage API  
✅ Random date generation (weekdays, 1-100 days ago)  
✅ Interactive Chart.js visualization  
✅ Prediction game logic with scoring  
✅ Error handling for invalid tickers  
✅ Responsive mobile-friendly design  
✅ GitHub Pages ready deployment  

## API Rate Limits

The included API key has rate limits. For production use:
- Get your own free API key from Alpha Vantage
- Replace the key in `script.js` line 3
- Consider implementing request caching

## Browser Compatibility

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers supported
- Requires JavaScript enabled
- No additional plugins needed