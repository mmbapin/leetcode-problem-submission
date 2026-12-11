class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        let newStr = s.replace(/[^a-zA-Z0-9]/g, "");
        let l = 0;
        let r = newStr.length - 1;
        while(l < r){
            if(newStr[l].toLowerCase() !== newStr[r].toLowerCase()){
                return false;
            }
            l++;
            r--;
        }
        return true;
    }
}
