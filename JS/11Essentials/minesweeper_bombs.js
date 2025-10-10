// NOTE: The following input values will be used for testing your solution.
console.log(mine_sweeper([[0, 2], [2, 0]], 3, 3) )// should return:
// [[0, 1, -1],
//  [1, 2, 1],
//  [-1, 1, 0]]

console.log(mine_sweeper([[0, 0], [0, 1], [1, 2]], 3, 4) )// should return:
// [[-1, -1, 2, 1],
//  [2, 3, -1, 1],
//  [0, 1, 1, 1]]

console.log(mine_sweeper([[1, 1], [1, 2], [2, 2], [4, 3]], 5, 5) )// should return:
// [[1, 2, 2, 1, 0],
//  [1, -1, -1, 2, 0],
//  [1, 3, -1, 2, 0],
//  [0, 1, 2, 2, 1],
//  [0, 0, 1, -1, 1]]


function mine_sweeper(bombs = [], num_rows = 0, num_cols = 0) {
    // Create the board initialized with zeros
    const board = Array.from({ length: num_rows }, () => Array(num_cols).fill(0));

    // Directions for the 8 neighboring cells
    const directions = [
        [-1, -1], [-1, 0], [-1, 1],
        [0, -1],          [0, 1],
        [1, -1], [1, 0], [1, 1]
    ];

    for (const [bombRow, bombCol] of bombs) {
        board[bombRow][bombCol] = -1; // Place the bomb
        // Increment the count for all valid neighboring cells
        for (const [dRow, dCol] of directions) {
            const newRow = bombRow + dRow;
            const newCol = bombCol + dCol;
            if (newRow >= 0 && newRow < num_rows && newCol >= 0 && newCol < num_cols && board[newRow][newCol] !== -1) {
                board[newRow][newCol]++;
            }
        }
    }
    return board;
}