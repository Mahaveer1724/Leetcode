/*
Given a non-empty array of integers nums, every element appears twice except for one. Find that single one.
You must implement a solution with a linear runtime complexity and use only constant extra space.

Example 1:
         Input: nums = [2,2,1]
         Output: 1
*/

// This is an optimal O(n) solution using the concept of xor 
var singleNumber = function(nums) {
    let xor = nums[0]
    for (let i = 1; i < nums.length; i++){
        xor = xor^nums[i]
    }
    return xor
};