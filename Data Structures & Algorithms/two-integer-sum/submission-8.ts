class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        for(let i=0;i<nums.length;i++){
            const check = target - nums[i]
            const checkIndex = nums.indexOf(check, i + 1)
            if(checkIndex !== -1){
                return [i, checkIndex]
            }
        }
    }
}
