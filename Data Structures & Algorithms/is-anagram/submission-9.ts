class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        if (s.length !== t.length) return false;
        const count = new Array(26).fill(0)
        for (const ch of s){
            count[ch.toLowerCase().charCodeAt(0) - 97]++
        }
        for (const ch of t){
            count[ch.toLowerCase().charCodeAt(0) - 97]--
        }
        return count.every(c => c === 0);
        return false
    }
}
