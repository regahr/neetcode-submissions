class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const mapAnagram = new Map<string, string[]>
        for(let i=0;i < strs.length;i++){
            const sortedString = [...strs[i]].sort((a, b) => a.localeCompare(b)).join("")
            if(!mapAnagram.has(sortedString)){
                mapAnagram.set(sortedString, [strs[i]])
            } else {
                mapAnagram.set(sortedString, [...mapAnagram.get(sortedString), strs[i]])
            } 
        }
        return Array.from(mapAnagram.values())
    }
}
