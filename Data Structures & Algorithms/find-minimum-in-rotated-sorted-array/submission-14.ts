class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMin(nums: number[]): number {


        let low = 0
        let high = nums.length - 1

        while (low < high){
            const mid = Math.floor((high + low)/2)
            if (nums[mid] > nums[high]){
                low = mid + 1
            } else { // nums[mid] < nums high
                high = mid
            }
        }
        return nums[low]
    }
}
