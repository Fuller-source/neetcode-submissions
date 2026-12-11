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
                console.log(`nums[startIndex]: ${nums[startIndex]}, nums[endIndex]: ${nums[endIndex]}`)
                startIndex += 1
                endIndex -= 1
            }
            console.log()
            return Math.min(nums[startIndex], nums[endIndex + 1])
        }

    }
}
