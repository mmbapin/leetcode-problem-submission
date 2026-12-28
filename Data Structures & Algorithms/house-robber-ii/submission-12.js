class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    helper(nums){
        let rob1 = 0;
        let rob2 = 0;
        for(let num of nums){
            let tmp = Math.max(num + rob1, rob2);
            rob1 = rob2;
            rob2 = tmp;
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
