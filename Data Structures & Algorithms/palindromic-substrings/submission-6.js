class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    countSubstrings(s) {
        let res = 0;

        function countSubstring(s, left, right){
            let count = 0;
            while(left >= 0 && right < s.length && s[left] === s[right]){
                count++;
                left--;
                right++;
            }
            return count;
        }

        for(let i = 0; i < s.length; i++){
            res += countSubstring(s, i, i);
            res += countSubstring(s, i, i + 1);
        }
        return res;
    }
}
