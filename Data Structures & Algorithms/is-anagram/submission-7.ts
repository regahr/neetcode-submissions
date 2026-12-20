class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        const sCount = new Array(26).fill(0)
        const tCount = new Array(26).fill(0)
        for (const ch of s){
            sCount[ch.toLowerCase().charCodeAt(0) - 97]++
        }
        for (const ch of t){
            tCount[ch.toLowerCase().charCodeAt(0) - 97]++
        }
        if(sCount.join(",") === tCount.join(",")) return true;
        return false
    }
}
