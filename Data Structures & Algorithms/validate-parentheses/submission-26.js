class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        let newStr = [];
        let pairs = {
            ')': '(',
            '}': '{',
            ']': '['
        };
        for(let str of s){
            if(['(', '{', '['].includes(str)){
                newStr.push(str);
            }else if([')', '}', ']'].includes(str)){
                if(pairs[str] !== newStr.pop()){
                    return false;
                }
            }
        }
        return newStr.length === 0;
    }
}
