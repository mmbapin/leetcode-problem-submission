class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    lengthOfLIS(nums) {
        let res = [];
        for(let num of nums){
            let left = 0;
            let right = nums.length - 1;
            while(left < right){
                let mid =  left + Math.floor((right - left) / 2);
                if(res[mid] < num){
                    left = mid + 1;
                }else{
                    right = mid;
                }
            }
            res[left] = num;
        }
        return res.length;
    }
}
