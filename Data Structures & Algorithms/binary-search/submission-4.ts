class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums: number[], target: number): number {
        let low = 0
        let high = nums.length - 1
        console.log(`high: ${high}, low: ${low}`)
        while(low <= high){
            let mid = Math.ceil((low + high)/2)
            if (nums[mid] === target){
                return mid
            } else if (nums[mid] > target){
                high = mid - 1
            } else if (nums[mid] < target){
                low = mid + 1
            }
        }

        return -1
    }
}
