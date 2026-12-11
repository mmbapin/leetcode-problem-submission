class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        // [2,20,4,10,3,4,5]
        let set = new Set(nums);
        let longest = 0;
        for(let num of nums){
            if(!set.has(num - 1)){
                let length = 1;
                while(set.has(num + length)){
                    length++;
                }
                longest = Math.max(longest, length)
            }
        }
        return longest;
    }
}
