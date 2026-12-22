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
        // const sortedArray = array.sort((a, b) => b[1] - a[1])
        // for(const sorted of sortedArray){
        //     if(result.length < k){
        //         result.push(sorted[0])
        //     }
        // }
        const buckets = Array.from({length: nums.length+1}, () => [])
        for(const [num, count] of array){
            buckets[count].push(num)
        }
        for (let i = nums.length; i >= 1; i--) {
            for (const num of buckets[i] ?? []) {
                result.push(num);
                if (result.length === k) return result;
            
            }
        }
        return result
    }
}
