/*Given an array nums of n integers where nums[i] is in the range [1, n], return an array of all the 
  integers in the range [1, n] that do not appear in nums.


Example 1:

         Input: nums = [4,3,2,7,8,2,3,1]
         Output: [5,6]
*/


//This is O(n) approach with a constant space O(1)
var findDisappearedNumbers = function(nums) {
    for (let i = 0; i<nums.length; i++) {
        nums[Math.abs(nums[i])-1] = Math.abs(nums[Math.abs(nums[i])-1]) * -1
    }

    let output = []
    for (let i = 0; i<nums.length; i++) {
        if(nums[i]>0) {
            output.push(i+1)
        }
    }

    return (output)
};

//-------------------------------------------------------------------------------------------------------------------------------------------------------------

// This is O(n) approach 
var findDisappearedNumbers = function(nums) {
    let newarr = new Set(nums)
    let output=[]

    for ( let i=1; i<=nums.length; i++) {
        if (!newarr.has(i)){
            output.push(i)
        }
    }
    return output
};