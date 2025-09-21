/**
 * @param {number[]} nums
 * @param {number} val
 * @return {number}
 */
var removeElement = function(nums, val) {
    let swap = 0;
    for(let i =0; i <nums.length; i++){
        if(nums[i] !== val){
            nums[swap] = nums[i];
            swap++;
        }
    }
    return swap;
};

let nums, val;
nums = [3,2,2,3], val = 3
console.log(removeElement(nums , val), nums)

nums = [0,1,2,2,3,0,4,2], val = 2

console.log(removeElement(nums , val), nums)
