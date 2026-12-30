class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const diffMap = new Map<number, number>()

        for (let i = 0; i < nums.length; i++){
            const difference = target - nums[i]
            if (diffMap.get(difference) !== undefined){
                return [diffMap.get(difference), i ]
            }
            diffMap.set(nums[i], i)
        }
        return []
    }
}
