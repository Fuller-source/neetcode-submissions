class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const buckets: number[][] = Array.from({ length: nums.length + 1}, () => [])
        const numsMap = new Map<number, number>()
        for (const num of nums){
            numsMap.set(num, (numsMap.get(num) ?? 0) + 1)
        }
        for (const [num, count] of numsMap){
            buckets[count].push(num)
        }
        console.log(buckets)

        const result = []
        for (let i = buckets.length - 1; i > 0; i--){
            for (const num of buckets[i]){
                result.push(num)
                if (result.length == k) return result
            }
        }
        return []
    }
}
