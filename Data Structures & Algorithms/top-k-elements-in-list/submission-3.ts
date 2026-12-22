class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const map = new Map<number, number>
        let result = []
        for(const num of nums){
            if(map.has(num)){
                map.set(num, map.get(num) + 1)
            } else {
                map.set(num, 1)
            }
        }
        const array = Array.from(map.entries())
        const sortedArray = array.sort((a, b) => b[1] - a[1])
        for(const sorted of sortedArray){
            if(result.length < k){
                result.push(sorted[0])
            }
        }
        return result
    }
}
