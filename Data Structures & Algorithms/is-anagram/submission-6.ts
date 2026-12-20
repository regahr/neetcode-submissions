class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        const sCount = new Array(26).fill(0)
        const tCount = new Array(26).fill(0)
        const map = new Map<string, string>
        for (const ch of s){
            sCount[ch.toLowerCase().charCodeAt(0) - 97]++
        }
        map.set(sCount.join(","), s);
        for (const ch of t){
            tCount[ch.toLowerCase().charCodeAt(0) - 97]++
        }
        if(map.has(tCount.join(","))) return true;
        return false
    }
}
