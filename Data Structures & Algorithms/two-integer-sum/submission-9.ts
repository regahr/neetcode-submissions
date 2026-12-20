class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        // Time O(n2) because of indexOf , but space O(1) because only store a few scalars, there's no object that grows with input size
        // for(let i=0;i<nums.length;i++){
        //     const check = target - nums[i]
        //     const checkIndex = nums.indexOf(check, i + 1)
        //     if(checkIndex !== -1){
        //         return [i, checkIndex]
        //     }
        // }
        const map = new Map<number, number>
        for(let i=0;i<nums.length;i++){
            const partner = target - nums[i]
            if(!map.has(partner)){
                map.set(nums[i], i)
            } else {
                return [map.get(partner), i]
            }
        }
    }
}
