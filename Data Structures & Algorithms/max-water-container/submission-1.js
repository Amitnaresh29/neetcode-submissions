class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let left = 0;
        let right = heights.length - 1;
        let area = 0;

        while (left < right) {

            let minH = Math.min(heights[left], heights[right]);

            let width = right - left;

            let currentArea = minH * width;

            area = Math.max(area, currentArea);

            if (heights[left] < heights[right]) {
                left++;
            } else {
                right--;
            }
        }

        return area;
    }
}
