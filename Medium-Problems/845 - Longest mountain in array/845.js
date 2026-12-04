/*
You may recall that an array arr is a mountain array if and only if:
         arr.length >= 3
         There exists some index i (0-indexed) with 0 < i < arr.length - 1 such that:
         arr[0] < arr[1] < ... < arr[i - 1] < arr[i]
         arr[i] > arr[i + 1] > ... > arr[arr.length - 1]

Given an integer array arr, return the length of the longest subarray, which is a mountain. Return 0 if there is no mountain subarray. 

Example 1:
         Input: arr = [2,1,4,7,3,2,5]
         Output: 5

Explanation: 
         The largest mountain is [1,4,7,3,2] which has length 5.
*/

// It is a good approach with a worst case of O(n^2)
var longestMountain = function(arr) {
    let max_length = 0

    for (let m = 1; m<arr.length-1; m++){
        if(arr[m-1]>=arr[m] || arr[m]<=arr[m+1]){
            continue
        }
        
        let l = m-1
        let r = m+1
        
        while (arr[r]>arr[r+1] && r<arr.length-1){
            r++
        }
        while (arr[l]>arr[l-1] && l>0){
            l--
        }
        let length = r-l+1
        max_length = Math.max(max_length,length)
    }
    return max_length
};