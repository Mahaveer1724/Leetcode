/*
Given an array nums containing n distinct numbers in the range [0, n], return the only number in the range that 
is missing from the array. 

Example 1:
         Input: nums = [3,0,1]
         Output: 2

Explanation:
         n = 3 since there are 3 numbers, so all numbers are in the range [0,3]. 2 is the missing number in the 
         range since it does not appear in nums.
*/

// This is optimal O(n) approach 
var missingNumber = function(nums) {
    let expectSum = (nums.length*(nums.length+1))/2
    let sum = 0
    for (let i = 0; i < nums.length; i++){
        sum = sum + nums[i]
    }
    let output = expectSum - sum
    return output
};