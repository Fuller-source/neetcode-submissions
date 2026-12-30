class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const strMap = new Map<string, string[]>()

        for (let str of strs){
            const strArray: number[] = new Array(26).fill(0)
            for (let char of str.split('')){
                let index = char.charCodeAt(0) - ('a').charCodeAt(0)
                strArray[index] += 1
            }
            const key = strArray.join(',')
            const keyVal = strMap.get(key)
            if (keyVal !== undefined){
                keyVal.push(str)
            } else {
                strMap.set(key, [str])
            }
        }
        return Array.from(strMap.values())
        
    }
}
