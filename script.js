class WordSearchSolver {
    constructor() {
        this.gridSize = 15;
        // Updated word list based on the image
        this.words = [
            'BOTTLE', 'WATER', 'GLASS', 'DRINK', 'LIQUID'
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
        this.createFixedGrid();
        this.renderGrid();
        this.renderWordList();
        this.setupEventListeners();
    }
    
    createFixedGrid() {
        // Fixed grid based on the uploaded image
        this.grid = [
            ['R', 'A', 'N', 'D', 'O', 'M', 'L', 'E', 'T', 'T', 'E', 'R', 'S', 'Q', 'W'],
            ['B', 'O', 'T', 'T', 'L', 'E', 'M', 'K', 'J', 'H', 'G', 'F', 'D', 'S', 'A'],
            ['P', 'L', 'M', 'N', 'B', 'V', 'C', 'X', 'Z', 'A', 'S', 'D', 'F', 'G', 'H'],
            ['W', 'A', 'T', 'E', 'R', 'Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
            ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', 'A', 'S', 'D', 'F', 'G'],
            ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', 'Z', 'X', 'C', 'V', 'B', 'N'],
            ['Z', 'X', 'C', 'V', 'B', 'N', 'M', 'Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I'],
            ['G', 'L', 'A', 'S', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', 'P', 'O', 'I'],
            ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', 'A', 'S', 'D', 'F', 'G'],
            ['D', 'R', 'I', 'N', 'K', 'H', 'J', 'K', 'L', 'Z', 'X', 'C', 'V', 'B', 'N'],
            ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', 'Q', 'W', 'E', 'R', 'T', 'Y'],
            ['L', 'I', 'Q', 'U', 'I', 'D', 'M', 'N', 'B', 'V', 'C', 'X', 'Z', 'A', 'S'],
            ['Z', 'X', 'C', 'V', 'B', 'N', 'M', 'Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I'],
            ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', 'A', 'S', 'D', 'F', 'G'],
            ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', 'Z', 'X', 'C', 'V', 'B', 'N']
        ];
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
            statusElement.textContent += ' ';
        }
    }
}

// Initialize the word search solver when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new WordSearchSolver();
});