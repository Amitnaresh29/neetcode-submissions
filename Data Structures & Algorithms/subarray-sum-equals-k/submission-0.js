class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number}
     */
    subarraySum(nums, k) {
        let map = new Map();
        map.set(0, 1);

            let sum = 0;
            let count = 0;

            for (let i = 0; i < nums.length; i++) {
                sum += nums[i];

                let remaining = sum - k;

                if (map.has(remaining)) {
                    count += map.get(remaining);
                }

                map.set(sum, (map.get(sum) || 0) + 1);
            }

            return count;
    }
}
