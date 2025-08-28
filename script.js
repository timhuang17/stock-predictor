class StockPredictionGame {
    constructor() {
        this.apiKey = 'VASBOE0HS6X61LI0';
        this.stockData = null;
        this.currentStock = '';
        this.gameStartDate = null;
        this.currentDateIndex = 0;
        this.score = 0;
        this.chart = null;
        this.gameData = [];
        this.visibleData = [];
        
        this.initializeEventListeners();
    }

    initializeEventListeners() {
        document.getElementById('startGame').addEventListener('click', () => this.startGame());
        document.getElementById('stockTicker').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.startGame();
        });
        document.getElementById('predictUp').addEventListener('click', () => this.makePrediction('up'));
        document.getElementById('predictDown').addEventListener('click', () => this.makePrediction('down'));
        document.getElementById('nextDay').addEventListener('click', () => this.nextDay());
        document.getElementById('newGame').addEventListener('click', () => this.resetGame());
    }

    async startGame() {
        const ticker = document.getElementById('stockTicker').value.trim().toUpperCase();
        
        if (!ticker) {
            this.showError('Please enter a stock ticker symbol');
            return;
        }

        this.showLoading(true);
        this.hideError();

        try {
            const stockData = await this.fetchStockData(ticker);
            if (!stockData) {
                this.showError('Invalid stock ticker symbol. Please try again.');
                this.showLoading(false);
                return;
            }

            this.currentStock = ticker;
            this.stockData = stockData;
            this.setupGame();
            this.showGameSection();
            
        } catch (error) {
            console.error('Error starting game:', error);
            this.showError('Failed to fetch stock data. Please try again.');
            this.showLoading(false);
        }
    }

    async fetchStockData(symbol) {
        try {
            const url = `https://www.alphavantage.co/query?function=TIME_SERIES_DAILY&symbol=${symbol}&apikey=${this.apiKey}&outputsize=full`;
            const response = await fetch(url);
            const data = await response.json();

            if (data['Error Message'] || data['Note'] || !data['Time Series (Daily)']) {
                return null;
            }

            return data['Time Series (Daily)'];
        } catch (error) {
            console.error('API fetch error:', error);
            return null;
        }
    }

    setupGame() {
        // Convert stock data to array format and sort by date
        const dataArray = Object.entries(this.stockData).map(([date, values]) => ({
            date: new Date(date),
            dateString: date,
            open: parseFloat(values['1. open']),
            high: parseFloat(values['2. high']),
            low: parseFloat(values['3. low']),
            close: parseFloat(values['4. close']),
            volume: parseInt(values['5. volume'])
        })).sort((a, b) => a.date - b.date);

        // Generate random start date (1-100 days ago, weekday, non-holiday)
        const startDate = this.generateRandomStartDate(dataArray);
        const startIndex = dataArray.findIndex(item => item.dateString === startDate);
        
        if (startIndex === -1 || startIndex < 7) {
            this.showError('Unable to find suitable date range for this stock. Please try another ticker.');
            return;
        }

        // Set up game data starting from 7 days before the start date
        this.gameData = dataArray.slice(startIndex - 7);
        this.gameStartDate = startDate;
        this.currentDateIndex = 7; // Start at the randomly selected date
        this.score = 0;

        // Initialize visible data (7 days before start date)
        this.visibleData = this.gameData.slice(0, this.currentDateIndex + 1);

        this.updateUI();
        this.createChart();
    }

    generateRandomStartDate(dataArray) {
        const today = new Date();
        const oneWeekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
        const hundredDaysAgo = new Date(today.getTime() - 100 * 24 * 60 * 60 * 1000);

        // Filter for weekdays within the date range
        const validDates = dataArray.filter(item => {
            const date = item.date;
            const dayOfWeek = date.getDay();
            return date >= hundredDaysAgo && 
                   date <= oneWeekAgo && 
                   dayOfWeek !== 0 && dayOfWeek !== 6 && // Not weekend
                   this.isNotHoliday(date);
        });

        if (validDates.length === 0) {
            // Fallback: just use weekdays if no valid dates found
            const weekdayDates = dataArray.filter(item => {
                const date = item.date;
                const dayOfWeek = date.getDay();
                return date >= hundredDaysAgo && 
                       date <= oneWeekAgo && 
                       dayOfWeek !== 0 && dayOfWeek !== 6;
            });
            
            if (weekdayDates.length > 0) {
                const randomIndex = Math.floor(Math.random() * weekdayDates.length);
                return weekdayDates[randomIndex].dateString;
            }
        }

        const randomIndex = Math.floor(Math.random() * validDates.length);
        return validDates[randomIndex].dateString;
    }

    isNotHoliday(date) {
        // Simple holiday check for major US holidays
        const month = date.getMonth() + 1;
        const day = date.getDate();
        
        // New Year's Day
        if (month === 1 && day === 1) return false;
        
        // Independence Day
        if (month === 7 && day === 4) return false;
        
        // Christmas
        if (month === 12 && day === 25) return false;
        
        // Thanksgiving (4th Thursday in November) - simplified check
        if (month === 11 && day >= 22 && day <= 28 && date.getDay() === 4) return false;
        
        return true;
    }

    createChart() {
        const ctx = document.getElementById('stockChart').getContext('2d');
        
        if (this.chart) {
            this.chart.destroy();
        }

        const labels = this.visibleData.map(item => 
            item.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
        );
        const prices = this.visibleData.map(item => item.close);

        this.chart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: `${this.currentStock} Stock Price`,
                    data: prices,
                    borderColor: '#667eea',
                    backgroundColor: 'rgba(102, 126, 234, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.1,
                    pointBackgroundColor: '#667eea',
                    pointBorderColor: '#ffffff',
                    pointBorderWidth: 2,
                    pointRadius: 5
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true,
                        position: 'top'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        title: {
                            display: true,
                            text: 'Price ($)'
                        },
                        grid: {
                            color: 'rgba(0,0,0,0.1)'
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: 'Date'
                        },
                        grid: {
                            color: 'rgba(0,0,0,0.1)'
                        }
                    }
                },
                animation: {
                    duration: 1000,
                    easing: 'easeInOutQuart'
                }
            }
        });
    }

    updateChart() {
        if (!this.chart) return;

        const labels = this.visibleData.map(item => 
            item.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
        );
        const prices = this.visibleData.map(item => item.close);

        this.chart.data.labels = labels;
        this.chart.data.datasets[0].data = prices;
        this.chart.update('active');
    }

    makePrediction(direction) {
        if (this.currentDateIndex >= this.gameData.length - 1) {
            this.showError('Game completed! No more data available.');
            return;
        }

        const currentPrice = this.gameData[this.currentDateIndex].close;
        const nextPrice = this.gameData[this.currentDateIndex + 1].close;
        const actualDirection = nextPrice > currentPrice ? 'up' : 'down';
        
        const isCorrect = direction === actualDirection;
        if (isCorrect) {
            this.score++;
        }

        this.showResult(isCorrect, currentPrice, nextPrice, direction, actualDirection);
    }

    showResult(isCorrect, currentPrice, nextPrice, prediction, actual) {
        const resultSection = document.getElementById('resultSection');
        const resultMessage = document.getElementById('resultMessage');
        const predictionSection = document.getElementById('predictionSection');
        
        const priceChange = nextPrice - currentPrice;
        const percentChange = ((priceChange / currentPrice) * 100).toFixed(2);
        const priceChangeText = priceChange >= 0 ? `+$${priceChange.toFixed(2)}` : `-$${Math.abs(priceChange).toFixed(2)}`;
        
        resultSection.className = `result-section ${isCorrect ? 'correct' : 'incorrect'}`;
        
        resultMessage.innerHTML = `
            <div style="font-size: 1.5rem; margin-bottom: 10px;">
                ${isCorrect ? '🎉 Correct!' : '❌ Incorrect!'}
            </div>
            <div>
                You predicted: ${prediction === 'up' ? '📈 UP' : '📉 DOWN'}<br>
                Actual result: ${actual === 'up' ? '📈 UP' : '📉 DOWN'}<br>
                Price changed from $${currentPrice.toFixed(2)} to $${nextPrice.toFixed(2)}<br>
                Change: ${priceChangeText} (${percentChange}%)
            </div>
        `;
        
        predictionSection.style.display = 'none';
        resultSection.style.display = 'block';
        
        this.updateScore();
    }

    nextDay() {
        this.currentDateIndex++;
        
        if (this.currentDateIndex >= this.gameData.length) {
            this.showError('Game completed! No more data available.');
            return;
        }

        // Add the new day's data to visible data
        this.visibleData = this.gameData.slice(0, this.currentDateIndex + 1);
        
        this.updateUI();
        this.updateChart();
        
        // Hide result section and show prediction section
        document.getElementById('resultSection').style.display = 'none';
        document.getElementById('predictionSection').style.display = 'block';
    }

    updateUI() {
        document.getElementById('stockSymbol').textContent = this.currentStock;
        document.getElementById('currentDate').textContent = 
            this.gameData[this.currentDateIndex].date.toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
        document.getElementById('score').textContent = this.score;
    }

    updateScore() {
        document.getElementById('score').textContent = this.score;
    }

    showGameSection() {
        document.getElementById('inputSection').style.display = 'none';
        document.getElementById('gameSection').style.display = 'block';
        this.showLoading(false);
    }

    showLoading(show) {
        document.getElementById('loading').style.display = show ? 'block' : 'none';
    }

    showError(message) {
        const errorElement = document.getElementById('errorMessage');
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }

    hideError() {
        const errorElement = document.getElementById('errorMessage');
        errorElement.classList.remove('show');
    }

    resetGame() {
        this.stockData = null;
        this.currentStock = '';
        this.gameStartDate = null;
        this.currentDateIndex = 0;
        this.score = 0;
        this.gameData = [];
        this.visibleData = [];
        
        if (this.chart) {
            this.chart.destroy();
            this.chart = null;
        }

        document.getElementById('inputSection').style.display = 'block';
        document.getElementById('gameSection').style.display = 'none';
        document.getElementById('stockTicker').value = '';
        this.hideError();
    }
}

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new StockPredictionGame();
});