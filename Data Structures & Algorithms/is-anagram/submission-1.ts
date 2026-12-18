class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        const sWord: Map<string, number> = new Map<string, number>;
        const tWord: Map<string, number> = new Map<string, number>;

        const sChars = [...s.replaceAll(" ", "")]
        const tChars = [...t.replaceAll(" ", "")]

        if(sChars.length != tChars.length){
            return false;
        }

        for(let i=0;i < sChars.length;i++){
            if(sWord.has(sChars[i])){
                sWord.set(sChars[i], (sWord.get(sChars[i]) + 1))
            } else {
                sWord.set(sChars[i], 1)
            }
        }

        for(let i=0;i < tChars.length;i++){
            if(sWord.has(tChars[i])){
                sWord.set(tChars[i], (sWord.get(tChars[i]) - 1))
            }
            if(sWord.get(tChars[i]) === 0){
                sWord.delete(tChars[i])
            } 
        }

        return sWord.size === 0;
    }
}
