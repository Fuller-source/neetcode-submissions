class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMin(nums: number[]): number {

        let startIndex = 0
        let endIndex = nums.length -1

        if (nums[startIndex] <= nums[endIndex]){
            return nums[0]
        } else {
            while (nums[startIndex] > nums[endIndex]){
                startIndex += 1
                endIndex -= 1
            }
            return Math.min(nums[startIndex], nums[endIndex + 1])
        }

    }
}
