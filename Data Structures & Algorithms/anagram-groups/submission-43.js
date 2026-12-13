class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        let count = {};
        for(let s of strs){
            let newChar = s.split("").sort().join("");
            if(!count[newChar]){
                count[newChar] = [];
            }
            count[newChar].push(s);
        }
        return Object.values(count);
    }
}
