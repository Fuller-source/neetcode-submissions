class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums: number[], target: number): number {
        
        let minIndex = this.findMinIndex(nums.slice(0,nums.length))
        let left = this.binSearch(nums, target, null, minIndex - 1)
        let right = this.binSearch(nums, target, minIndex, null)

        return Math.max(left, right)
    }

    binSearch(nums: number[], target: number, low?: number, high?: number): number {

        low = low ?? 0
        high = high ?? nums.length - 1

        // 1, 3, 5.   T = 5
        while (low <= high){
            const mid = Math.floor((low + high) / 2)
            if (nums[mid] == target){
                return mid
            } else if (target < nums[mid]){
                high = mid - 1
            } else {
                low = mid + 1
            }
        }
        return -1
    }

    findMinIndex(nums: number[]): number {
        let low = 0
        let high = nums.length - 1

        while (low < high){
            const mid = Math.floor((high + low) / 2)
            if (nums[mid] > nums[high]){
                low = mid + 1
            } else {
                high = mid
            }
        }
        return low
    }
}
