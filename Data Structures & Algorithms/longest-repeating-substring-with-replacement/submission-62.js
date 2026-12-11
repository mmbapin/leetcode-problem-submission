class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s, k) {
        let freq = {};
        let result = 0;
        let left = 0;
        let maxLength = 0;
        for(let right = 0; right < s.length; right++){
            if(!freq[s[right]]) freq[s[right]] = 0;
            freq[s[right]]++;

            maxLength = Math.max(maxLength, freq[s[right]]);
            let window = right - left + 1;
            while(window - maxLength > k){
                freq[s[left]]--;
                left++;
                window--
            }
            result = Math.max(result, window);
        }
        return result;
    }
}
