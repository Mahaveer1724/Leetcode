/*
You are given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.
You may assume that each input would have exactly one solution, and you may not use the same element twice.
You can return the answer in any order.

Example 1:

         Input: nums = [2,7,11,15], target = 9

         Output: [0,1]

Explanation:

         The sum of nums[0] and nums[1] is 2 + 7 = 9, which equals the target. Therefore, the indices [0, 1] are returned.
*/

//This is optimal O(n) approach
var twoSum = function(nums, target) {
    const hash = {}
    
    for (let i = 0; i < nums.length; i++){
        hash[nums[i]]=i
    }

    for (let i=0; i<nums.length; i++){
        let x = target - nums[i]
        if (hash[x] !== undefined && i !== hash[x]){
            return [i,hash[x]]
        }
    }
};