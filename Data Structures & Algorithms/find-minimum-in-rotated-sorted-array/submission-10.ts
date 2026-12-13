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
            // [3,4,5,1,2]
            while (low < high){
                mid = Math.floor((high + low)/2)
                if (nums[mid] > nums[high]){
                    low = mid + 1
                } else {
                    high = mid
                }
            }
            return nums[low]
        }

    }
}
