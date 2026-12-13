class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMin(nums: number[]): number {

        let low = 0
        let mid
        let high = nums.length -1
        
        if (nums[low] <= nums[high]){
            return nums[0]
        } else {
            while (nums[low] >= nums[high]){
                mid = Math.ceil((high + low)/2)
                if (nums[mid] > nums[high]){
                    low = mid
                } else if (nums[mid] < nums[high]) {
                    high = mid
                } else {
                    return nums[mid]
                }
            }
        }

    }
}
