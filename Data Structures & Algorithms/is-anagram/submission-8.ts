class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        const count = new Array(26).fill(0)
        for (const ch of s){
            count[ch.toLowerCase().charCodeAt(0) - 97]++
        }
        for (const ch of t){
            count[ch.toLowerCase().charCodeAt(0) - 97]--
        }
        if(count.join(",") === new Array(26).fill(0).join(",")) return true;
        return false
    }
}
