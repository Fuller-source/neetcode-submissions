class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const numsMap = new Map<number, number>()

        for (const num of nums){
            numsMap.set(num, (numsMap.get(num) ?? 0) + 1)
        }

        const sortedVals = [...numsMap.entries()].sort((a, b) => b[1] - a[1])
        console.log(sortedVals.slice(0, k))
        return [...sortedVals.slice(0,k).map(pair => pair[0])]

    }
}
