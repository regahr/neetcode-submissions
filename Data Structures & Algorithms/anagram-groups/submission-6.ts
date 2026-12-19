class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const mapAnagram = new Map<string, string[]>
        for(let i=0;i < strs.length;i++){
            const sortedString = [...strs[i]].sort((a, b) => a < b ? -1 : a > b ? 1 : 0).join("")
            const counts = new Array(26).fill(0)             
            const word = strs[i]
            for(let j=0; j < word.length; j++){
                let charCode = word[j].toLowerCase().charCodeAt(0)
                if (charCode >= 97 && charCode <= 122) {
                    charCode = charCode - 96;
                }
                counts[charCode]++
            }
            const key = counts.join(",");
            if(mapAnagram.has(key)){
                mapAnagram.set(key, [...mapAnagram.get(key).values(), word])
            } else {
                mapAnagram.set(key, [strs[i]])
            }
        }
        return Array.from(mapAnagram.values())
    }
}
