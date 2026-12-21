class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */

    helper(nums){
        let rob1 = 0;
        let rob2 = 0;
        for(let num of nums){
            let temp = Math.max(num + rob1, rob2);
            rob1 = rob2;
            rob2 = temp;
        }
        return rob2;
    }

    rob(nums) {
        return Math.max(
            nums[0],
            Math.max(
                this.helper(nums.slice(1)),
                this.helper(nums.slice(0, -1))
            )
        )
    }
}
