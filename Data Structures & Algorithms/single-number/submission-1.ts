class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    singleNumber(nums: number[]): number {
        const occurenceMap = new Map<number, number>
        
        for (let num of nums){
            if (!occurenceMap.get(num)){
                occurenceMap.set(num, 1)
            } else {
                occurenceMap.set(num, occurenceMap.get(num) + 1)
            }
        }
        const sortedMap = new Map([...occurenceMap].sort((a, b) => a[1] - b[1]))
        return sortedMap.keys().next().value; 
    }
}
