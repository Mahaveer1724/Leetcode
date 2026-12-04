/*
Given an integer array nums sorted in non-decreasing order, return an array of the 
squares of each number sorted in non-decreasing order.

Example 1:
         Input: nums = [-4,-1,0,3,10]
         Output: [0,1,9,16,100]

Explanation: 
         After squaring, the array becomes [16,1,0,9,100].
         After sorting, it becomes [0,1,9,16,100].
*/

// This is optimal O(n) approach by splitting the array then squaring then adding in output array.
var sortedSquares = function(nums) {
    let m = nums.length - 1
    for (let i=0; i<nums.length; i++){
        if(nums[i]>=0){
            m = i
            break
        }
    }

    let A = nums.slice(0,m)
    let B = nums.slice(m)

    A.reverse()

    for (let i=0; i<A.length; i++){
        A[i] = A[i]*(-1)
    }

    let result = []
    let i = 0
    let j = 0
    while (i<A.length && j<B.length){
        if (A[i]<B[j]){
            result.push(A[i])
            i++
        }
        else{
            result.push(B[j])
            j++
        }
    }
    if (i<A.length){
        result.push(...A.slice(i))
    }
    if (j<B.length){
        result.push(...B.slice(j))
    }

    for (let i = 0; i < result.length; i++){
        result[i] = result[i]*result[i]
    }
    return result

};