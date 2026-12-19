class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const mapAnagram = new Map<string, string[]>
        for(let i=0;i < strs.length;i++){
            const sortedString = [...strs[i]].sort((a, b) => a < b ? -1 : a > b ? 1 : 0).join("")
            if(!mapAnagram.has(sortedString)){
                mapAnagram.set(sortedString, [strs[i]])
            } else {
                const group = mapAnagram.get(sortedString)
                group.push(strs[i])
                mapAnagram.set(sortedString, group)
            } 
        }
        return Array.from(mapAnagram.values())
    }
}
