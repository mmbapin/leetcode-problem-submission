class Solution {
    /**
     * @param {character[][]} board
     * @param {string} word
     * @return {boolean}
     */
    exist(board, word) {
        let ROW = board.length;
        let COL = board[0].length;

        function dfs(r, c, i){
            if(i === word.length) return true;
            if(
                r < 0 ||
                c < 0 ||
                r >= ROW ||
                c >= COL ||
                board[r][c] !== word[i] ||
                board[r][c] === '#'
            ){
                return false
            }
            board[r][c] = '#';
            const res = 
                dfs(r + 1, c, i + 1) ||
                dfs(r - 1, c, i + 1) ||
                dfs(r, c + 1, i + 1) ||
                dfs(r, c - 1, i + 1);
            board[r][c] = word[i]
            return res;
        }

        for(let i = 0; i < ROW; i++){
            for(let j = 0; j < COL; j++){
                if(dfs(i, j, 0)) return true;
            }
        }
        return false;
    }
}
