class CandyCrushGame {
    constructor() {
        this.board = [];
        this.score = 0;
        this.moves = 30;
        this.level = 1;
        this.target = 5000;
        this.selectedCandy = null;
        this.gameRunning = true;
        this.candyTypes = ['🍬', '🍭', '🍪', '🍰', '🧁', '🍫'];
        this.candyColors = ['red', 'blue', 'green', 'yellow', 'purple', 'orange'];
        
        this.initializeGame();
        this.setupEventListeners();
    }
    
    initializeGame() {
        this.generateBoard();
        this.renderBoard();
        this.updateUI();
        this.removeInitialMatches();
    }
    
    generateBoard() {
        this.board = [];
        for (let row = 0; row < 8; row++) {
            this.board[row] = [];
            for (let col = 0; col < 8; col++) {
                let candyType;
                do {
                    candyType = Math.floor(Math.random() * this.candyTypes.length);
                } while (this.wouldCreateMatch(row, col, candyType));
                
                this.board[row][col] = {
                    type: candyType,
                    color: this.candyColors[candyType]
                };
            }
        }
    }
    
    wouldCreateMatch(row, col, candyType) {
        let horizontalCount = 1;
        let verticalCount = 1;
        
        for (let i = col - 1; i >= 0 && this.board[row][i].type === candyType; i--) {
            horizontalCount++;
        }
        for (let i = col + 1; i < 8 && this.board[row][i] && this.board[row][i].type === candyType; i++) {
            horizontalCount++;
        }
        
        for (let i = row - 1; i >= 0 && this.board[i][col].type === candyType; i--) {
            verticalCount++;
        }
        for (let i = row + 1; i < 8 && this.board[i] && this.board[i][col].type === candyType; i++) {
            verticalCount++;
        }
        
        return horizontalCount >= 3 || verticalCount >= 3;
    }
    
    renderBoard() {
        const gameBoard = document.getElementById('gameBoard');
        gameBoard.innerHTML = '';
        
        for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                const candy = document.createElement('div');
                candy.className = `candy ${this.board[row][col].color}`;
                candy.textContent = this.candyTypes[this.board[row][col].type];
                candy.dataset.row = row;
                candy.dataset.col = col;
                
                candy.addEventListener('click', (e) => this.handleCandyClick(e));
                candy.addEventListener('mousedown', (e) => this.handleMouseDown(e));
                candy.addEventListener('mouseenter', (e) => this.handleMouseEnter(e));
                candy.addEventListener('mouseup', (e) => this.handleMouseUp(e));
                
                gameBoard.appendChild(candy);
            }
        }
    }
    
    handleCandyClick(event) {
        if (!this.gameRunning) return;
        
        const row = parseInt(event.target.dataset.row);
        const col = parseInt(event.target.dataset.col);
        
        if (this.selectedCandy === null) {
            this.selectedCandy = { row, col };
            event.target.classList.add('selected');
        } else {
            const prevCandy = document.querySelector('.candy.selected');
            if (prevCandy) prevCandy.classList.remove('selected');
            
            if (this.isAdjacent(this.selectedCandy.row, this.selectedCandy.col, row, col)) {
                this.swapCandies(this.selectedCandy.row, this.selectedCandy.col, row, col);
                this.moves--;
                this.updateUI();
                
                setTimeout(() => {
                    if (!this.checkForMatches()) {
                        this.swapCandies(this.selectedCandy.row, this.selectedCandy.col, row, col);
                    }
                }, 300);
            }
            
            this.selectedCandy = null;
        }
    }
    
    handleMouseDown(event) {
        if (!this.gameRunning) return;
        event.preventDefault();
        this.dragStart = { row: parseInt(event.target.dataset.row), col: parseInt(event.target.dataset.col) };
        event.target.classList.add('selected');
    }
    
    handleMouseEnter(event) {
        if (this.dragStart) {
            const row = parseInt(event.target.dataset.row);
            const col = parseInt(event.target.dataset.col);
            
            if (this.isAdjacent(this.dragStart.row, this.dragStart.col, row, col)) {
                this.swapCandies(this.dragStart.row, this.dragStart.col, row, col);
                this.moves--;
                this.updateUI();
                
                setTimeout(() => {
                    if (!this.checkForMatches()) {
                        this.swapCandies(this.dragStart.row, this.dragStart.col, row, col);
                    }
                }, 300);
                
                this.dragStart = null;
                document.querySelectorAll('.candy.selected').forEach(candy => candy.classList.remove('selected'));
            }
        }
    }
    
    handleMouseUp(event) {
        if (this.dragStart) {
            document.querySelectorAll('.candy.selected').forEach(candy => candy.classList.remove('selected'));
            this.dragStart = null;
        }
    }
    
    isAdjacent(row1, col1, row2, col2) {
        const rowDiff = Math.abs(row1 - row2);
        const colDiff = Math.abs(col1 - col2);
        return (rowDiff === 1 && colDiff === 0) || (rowDiff === 0 && colDiff === 1);
    }
    
    swapCandies(row1, col1, row2, col2) {
        const temp = this.board[row1][col1];
        this.board[row1][col1] = this.board[row2][col2];
        this.board[row2][col2] = temp;
        this.renderBoard();
    }
    
    checkForMatches() {
        const matches = [];
        
        for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                const horizontalMatches = this.findHorizontalMatches(row, col);
                const verticalMatches = this.findVerticalMatches(row, col);
                
                if (horizontalMatches.length >= 3) {
                    matches.push(...horizontalMatches);
                }
                if (verticalMatches.length >= 3) {
                    matches.push(...verticalMatches);
                }
            }
        }
        
        if (matches.length > 0) {
            this.processMatches(matches);
            return true;
        }
        
        return false;
    }
    
    findHorizontalMatches(row, col) {
        const matches = [{ row, col }];
        const candyType = this.board[row][col].type;
        
        for (let i = col + 1; i < 8 && this.board[row][i].type === candyType; i++) {
            matches.push({ row, col: i });
        }
        
        for (let i = col - 1; i >= 0 && this.board[row][i].type === candyType; i--) {
            matches.unshift({ row, col: i });
        }
        
        return matches;
    }
    
    findVerticalMatches(row, col) {
        const matches = [{ row, col }];
        const candyType = this.board[row][col].type;
        
        for (let i = row + 1; i < 8 && this.board[i][col].type === candyType; i++) {
            matches.push({ row: i, col });
        }
        
        for (let i = row - 1; i >= 0 && this.board[i][col].type === candyType; i--) {
            matches.unshift({ row: i, col });
        }
        
        return matches;
    }
    
    processMatches(matches) {
        const uniqueMatches = [...new Set(matches.map(m => `${m.row}-${m.col}`))].map(s => {
            const [row, col] = s.split('-').map(Number);
            return { row, col };
        });
        
        this.score += uniqueMatches.length * 10;
        this.updateUI();
        
        this.animateMatches(uniqueMatches);
        
        setTimeout(() => {
            this.removeMatches(uniqueMatches);
            this.dropCandies();
            this.fillEmptySpaces();
            
            setTimeout(() => {
                if (this.checkForMatches()) {
                    this.processMatches([]);
                } else {
                    this.checkGameState();
                }
            }, 300);
        }, 500);
    }
    
    animateMatches(matches) {
        matches.forEach(match => {
            const candyElement = document.querySelector(`[data-row="${match.row}"][data-col="${match.col}"]`);
            if (candyElement) {
                candyElement.classList.add('matching');
            }
        });
    }
    
    removeMatches(matches) {
        matches.forEach(match => {
            this.board[match.row][match.col] = null;
        });
    }
    
    dropCandies() {
        for (let col = 0; col < 8; col++) {
            let writeIndex = 7;
            
            for (let row = 7; row >= 0; row--) {
                if (this.board[row][col] !== null) {
                    if (writeIndex !== row) {
                        this.board[writeIndex][col] = this.board[row][col];
                        this.board[row][col] = null;
                    }
                    writeIndex--;
                }
            }
        }
    }
    
    fillEmptySpaces() {
        for (let col = 0; col < 8; col++) {
            for (let row = 0; row < 8; row++) {
                if (this.board[row][col] === null) {
                    this.board[row][col] = {
                        type: Math.floor(Math.random() * this.candyTypes.length),
                        color: this.candyColors[Math.floor(Math.random() * this.candyColors.length)]
                    };
                }
            }
        }
        this.renderBoard();
    }
    
    removeInitialMatches() {
        let hasMatches = true;
        while (hasMatches) {
            hasMatches = this.checkForMatches();
            if (hasMatches) {
                this.fillEmptySpaces();
            }
        }
    }
    
    updateUI() {
        document.getElementById('score').textContent = this.score;
        document.getElementById('moves').textContent = this.moves;
        document.getElementById('level').textContent = this.level;
        document.getElementById('target').textContent = this.target;
    }
    
    checkGameState() {
        if (this.score >= this.target) {
            this.showLevelComplete();
        } else if (this.moves <= 0) {
            this.showGameOver();
        }
    }
    
    showLevelComplete() {
        document.getElementById('levelScore').textContent = this.score;
        document.getElementById('levelCompleteModal').classList.remove('hidden');
        this.gameRunning = false;
    }
    
    showGameOver() {
        document.getElementById('finalScore').textContent = this.score;
        document.getElementById('gameOverModal').classList.remove('hidden');
        this.gameRunning = false;
    }
    
    showPause() {
        document.getElementById('pauseModal').classList.remove('hidden');
        this.gameRunning = false;
    }
    
    hideModal(modalId) {
        document.getElementById(modalId).classList.add('hidden');
        this.gameRunning = true;
    }
    
    nextLevel() {
        this.level++;
        this.moves = 30 + (this.level - 1) * 5;
        this.target = this.target + 2000;
        this.score = 0;
        this.initializeGame();
        this.hideModal('levelCompleteModal');
    }
    
    restartGame() {
        this.level = 1;
        this.moves = 30;
        this.target = 5000;
        this.score = 0;
        this.initializeGame();
        this.hideModal('gameOverModal');
    }
    
    resumeGame() {
        this.hideModal('pauseModal');
    }
    
    getHint() {
        for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                const directions = [[0, 1], [1, 0], [0, -1], [-1, 0]];
                for (const [dr, dc] of directions) {
                    const newRow = row + dr;
                    const newCol = col + dc;
                    
                    if (newRow >= 0 && newRow < 8 && newCol >= 0 && newCol < 8) {
                        this.swapCandies(row, col, newRow, newCol);
                        if (this.checkForMatches()) {
                            this.swapCandies(row, col, newRow, newCol);
                            this.highlightHint(row, col, newRow, newCol);
                            return;
                        }
                        this.swapCandies(row, col, newRow, newCol);
                    }
                }
            }
        }
    }
    
    highlightHint(row1, col1, row2, col2) {
        const candy1 = document.querySelector(`[data-row="${row1}"][data-col="${col1}"]`);
        const candy2 = document.querySelector(`[data-row="${row2}"][data-col="${col2}"]`);
        
        if (candy1) candy1.style.boxShadow = '0 0 20px #00ff00';
        if (candy2) candy2.style.boxShadow = '0 0 20px #00ff00';
        
        setTimeout(() => {
            if (candy1) candy1.style.boxShadow = '';
            if (candy2) candy2.style.boxShadow = '';
        }, 2000);
    }
    
    shuffleBoard() {
        if (this.moves <= 0) return;
        
        const allCandies = [];
        for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                allCandies.push(this.board[row][col]);
            }
        }
        
        for (let i = allCandies.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [allCandies[i], allCandies[j]] = [allCandies[j], allCandies[i]];
        }
        
        let index = 0;
        for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                this.board[row][col] = allCandies[index++];
            }
        }
        
        this.renderBoard();
        this.moves = Math.max(0, this.moves - 5);
        this.updateUI();
    }
    
    setupEventListeners() {
        document.getElementById('restartBtn').addEventListener('click', () => this.restartGame());
        document.getElementById('nextLevelBtn').addEventListener('click', () => this.nextLevel());
        document.getElementById('resumeBtn').addEventListener('click', () => this.resumeGame());
        document.getElementById('mainMenuBtn').addEventListener('click', () => this.restartGame());
        document.getElementById('hintBtn').addEventListener('click', () => this.getHint());
        document.getElementById('shuffleBtn').addEventListener('click', () => this.shuffleBoard());
        document.getElementById('pauseBtn').addEventListener('click', () => this.showPause());
        
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                if (this.gameRunning) {
                    this.showPause();
                } else {
                    this.resumeGame();
                }
            }
        });
    }
}

window.addEventListener('DOMContentLoaded', () => {
    new CandyCrushGame();
});
