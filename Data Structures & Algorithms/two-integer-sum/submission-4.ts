class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        let diffMap = new Map()

        for (let i = 0; i < nums.length; i++){
            let difference = target - nums[i]
            if (diffMap.get(difference) !== undefined){
                console.log(diffMap.get(difference))
                return [diffMap.get(difference), i ]
            }
            diffMap.set(nums[i], i)
        }
    }
}
