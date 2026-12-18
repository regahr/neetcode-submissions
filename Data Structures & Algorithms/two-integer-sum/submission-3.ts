class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const twoSumMap = new Map<number, number>

        for(let i=0;i<nums.length;i++){
            const partner = target - nums[i]
            if(twoSumMap.has(partner)){
                return[twoSumMap.get(partner), i]
            } else {
                twoSumMap.set(nums[i], i)
            }
        }
        return [];
    }
}
