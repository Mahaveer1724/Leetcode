/*
You are given an integer array height of length n. There are n vertical lines drawn such that the two endpoints of 
the ith line are (i, 0) and (i, height[i]).
Find two lines that together with the x-axis form a container, such that the container contains the most water.
Return the maximum amount of water a container can store.

Note that you may not slant the container.

Example 1:
         Image is attached in the folder for reference example
         Input: height = [1,8,6,2,5,4,8,3,7]
         Output: 49

Explanation: 
         The above vertical lines are represented by array [1,8,6,2,5,4,8,3,7]. In this case, the max area of 
         water (blue section) the container can contain is 49.
*/

// This is optimal O(n) approach using two pointers
var maxArea = function(height) {
    let l = 0 
    let r = height.length - 1
    max_area = 0

    while (l<r){
        let area = Math.min(height[l],height[r])*(r-l)
        max_area = Math.max(max_area,area)

        if (height[l]<height[r]){
            l++
        }
        else {
            r--
        }
    }

    return max_area
};