class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @returns {number[][]}
     */
    combinationSum(nums, target) {
        let res = [];
        
        function backtrack(subset, i, need){
            if(need === 0){
                res.push([...subset]);
                return;
            }

            if(i >= nums.length || need < 0){
                return
            }

            subset.push(nums[i]);
            backtrack(subset, i, need - nums[i]);
            subset.pop();
            backtrack(subset, i + 1, need);
        }

        backtrack([], 0, target);
        return res;
    }
}
