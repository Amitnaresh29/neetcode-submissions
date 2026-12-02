class Solution {
    /**
     * @param {number[]} nums
     * @return {void} Do not return anything, modify nums in-place instead.
     */
    sortColors(nums) {
        let red = nums.filter(num => num == 0);
        let white = nums.filter(num => num == 1);
        let blue = nums.filter(num => num == 2);

        let result = [...red, ...white, ...blue];

        for (let i = 0; i < nums.length; i++) {
            nums[i] = result[i];
        }
    }
}
