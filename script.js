class WordSearchSolver {
    constructor() {
        this.gridSize = 15;
        this.words = [
            'BABY', 'BOTTLE', 'RATTLE', 'CRIB', 'PACIFIER',
            'DIAPER', 'BLANKET', 'STROLLER', 'MOBILE', 'BIB',
            'TEDDY', 'MILK', 'TOYS', 'ONESIE', 'SHOES'
        ];
        this.grid = [];
        this.foundWords = [];
        this.directions = [
            [-1, -1], [-1, 0], [-1, 1],
            [0, -1],           [0, 1],
            [1, -1],  [1, 0],  [1, 1]
        ];
        
        this.init();
    }
    
    init() {
        this.generateGrid();
        this.placeWords();
        this.fillRandomLetters();
        this.renderGrid();
        this.renderWordList();
        this.setupEventListeners();
    }
    
    generateGrid() {
        this.grid = Array(this.gridSize).fill().map(() => 
            Array(this.gridSize).fill('')
        );
    }
    
    placeWords() {
        const shuffledWords = [...this.words].sort(() => Math.random() - 0.5);
        
        for (const word of shuffledWords) {
            let placed = false;
            let attempts = 0;
            
            while (!placed && attempts < 100) {
                const direction = this.directions[Math.floor(Math.random() * this.directions.length)];
                const startRow = Math.floor(Math.random() * this.gridSize);
                const startCol = Math.floor(Math.random() * this.gridSize);
                
                if (this.canPlaceWord(word, startRow, startCol, direction)) {
                    this.placeWord(word, startRow, startCol, direction);
                    placed = true;
                }
                attempts++;
            }
        }
    }
    
    canPlaceWord(word, row, col, direction) {
        const [dRow, dCol] = direction;
        
        for (let i = 0; i < word.length; i++) {
            const newRow = row + i * dRow;
            const newCol = col + i * dCol;
            
            if (newRow < 0 || newRow >= this.gridSize || 
                newCol < 0 || newCol >= this.gridSize) {
                return false;
            }
            
            if (this.grid[newRow][newCol] !== '' && 
                this.grid[newRow][newCol] !== word[i]) {
                return false;
            }
        }
        
        return true;
    }
    
    placeWord(word, row, col, direction) {
        const [dRow, dCol] = direction;
        
        for (let i = 0; i < word.length; i++) {
            const newRow = row + i * dRow;
            const newCol = col + i * dCol;
            this.grid[newRow][newCol] = word[i];
        }
    }
    
    fillRandomLetters() {
        const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        
        for (let i = 0; i < this.gridSize; i++) {
            for (let j = 0; j < this.gridSize; j++) {
                if (this.grid[i][j] === '') {
                    this.grid[i][j] = letters[Math.floor(Math.random() * letters.length)];
                }
            }
        }
    }
    
    renderGrid() {
        const gridElement = document.getElementById('grid');
        gridElement.innerHTML = '';
        
        for (let i = 0; i < this.gridSize; i++) {
            for (let j = 0; j < this.gridSize; j++) {
                const cell = document.createElement('div');
                cell.className = 'cell';
                cell.textContent = this.grid[i][j];
                cell.dataset.row = i;
                cell.dataset.col = j;
                gridElement.appendChild(cell);
            }
        }
    }
    
    renderWordList() {
        const wordListElement = document.getElementById('word-list');
        wordListElement.innerHTML = '';
        
        this.words.forEach(word => {
            const wordItem = document.createElement('div');
            wordItem.className = 'word-item';
            wordItem.textContent = word;
            wordItem.dataset.word = word;
            wordListElement.appendChild(wordItem);
        });
    }
    
    setupEventListeners() {
        document.getElementById('solve-btn').addEventListener('click', () => {
            this.solveAllWords();
        });
    }
    
    findWord(word) {
        for (let row = 0; row < this.gridSize; row++) {
            for (let col = 0; col < this.gridSize; col++) {
                for (const direction of this.directions) {
                    const result = this.checkWordAtPosition(word, row, col, direction);
                    if (result) {
                        return result;
                    }
                }
            }
        }
        return null;
    }
    
    checkWordAtPosition(word, startRow, startCol, direction) {
        const [dRow, dCol] = direction;
        const positions = [];
        
        for (let i = 0; i < word.length; i++) {
            const row = startRow + i * dRow;
            const col = startCol + i * dCol;
            
            if (row < 0 || row >= this.gridSize || 
                col < 0 || col >= this.gridSize || 
                this.grid[row][col] !== word[i]) {
                return null;
            }
            
            positions.push([row, col]);
        }
        
        return positions;
    }
    
    highlightWord(positions, colorIndex) {
        positions.forEach(([row, col]) => {
            const cell = document.querySelector(`[data-row="${row}"][data-col="${col}"]`);
            if (cell) {
                cell.classList.add(`highlight-${colorIndex % 10}`);
            }
        });
    }
    
    markWordAsFound(word) {
        const wordElement = document.querySelector(`[data-word="${word}"]`);
        if (wordElement) {
            wordElement.classList.add('found');
        }
    }
    
    async solveAllWords() {
        const solveBtn = document.getElementById('solve-btn');
        const statusElement = document.getElementById('status');
        
        solveBtn.disabled = true;
        solveBtn.textContent = 'Solving...';
        statusElement.textContent = 'Finding words...';
        
        let foundCount = 0;
        
        for (let i = 0; i < this.words.length; i++) {
            const word = this.words[i];
            
            // Add delay for animation effect
            await new Promise(resolve => setTimeout(resolve, 500));
            
            const positions = this.findWord(word);
            if (positions) {
                this.highlightWord(positions, i);
                this.markWordAsFound(word);
                this.foundWords.push(word);
                foundCount++;
                
                statusElement.textContent = `Found: ${foundCount}/${this.words.length} words`;
            }
        }
        
        solveBtn.disabled = false;
        solveBtn.textContent = 'Solve Again';
        statusElement.textContent = `Complete! Found ${foundCount}/${this.words.length} words!`;
        
        if (foundCount === this.words.length) {
            statusElement.style.color = '#006400';
            statusElement.textContent += ' 🎉';
        }
    }
}

// Initialize the word search solver when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new WordSearchSolver();
});

