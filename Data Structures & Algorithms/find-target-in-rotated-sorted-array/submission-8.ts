class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums: number[], target: number): number {
        
        let minIndex = this.findMid(nums.slice(0,nums.length))
        let left = this.binSearch(nums.slice(0, minIndex), target)
        let right = this.binSearch(nums.slice(minIndex, nums.length), target)
        if (right !== -1) right += minIndex

        return Math.max(left, right)
    }

    binSearch(nums: number[], target: number): number {

        let low = 0
        let high = nums.length - 1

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

    findMid(nums: number[]): number {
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
