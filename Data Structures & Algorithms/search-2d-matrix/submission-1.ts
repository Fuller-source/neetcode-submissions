class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix: number[][], target: number): boolean {

        let lowOut = 0
        let midOut
        let highOut = matrix.length - 1

        

        // Binary within Binary
        while (lowOut <= highOut){
            midOut = Math.ceil((highOut + lowOut)/2)
            let nums = matrix[midOut]
            let low = 0
            let mid
            let high = nums.length -1
            console.log(`highOut: ${highOut}, midOut: ${midOut}, lowOut: ${lowOut}`)
            if (nums[low] <= target && nums[high] >= target){
                while (low <= high){
                    mid = Math.ceil((high + low)/2)
                    if (nums[mid] == target){
                        return true
                    } else if (nums[mid] > target){
                        high = mid - 1
                    } else if (nums[mid] < target){
                        low = mid + 1
                    }
                }
                return false
            } else if (nums[low] > target) {
                highOut = midOut - 1
            } else if (nums[high] < target){
                lowOut = midOut + 1
            }
        }
        return false
    }
}
