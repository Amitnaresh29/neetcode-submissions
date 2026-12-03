class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    majorityElement(nums) {
        let count = new Map();
        let arr =[];

        for(let i=0; i<nums.length;i++){
            count.set(nums[i],(count.get(nums[i]) || 0)+ 1); 
            let occurence = count.get(nums[i]);
            if(occurence > nums.length/3 && !arr.includes(nums[i])){
                arr.push(nums[i]);
            }
        }
        return arr;
    }
}
