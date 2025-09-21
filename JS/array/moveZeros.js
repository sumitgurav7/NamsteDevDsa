/**
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var moveZeroes = function(nums) {
    let swapIndex= 0;
    if(nums.length < 2){
        return;
    }
    for(let i =0; i<nums.length; i++){
        
        if(nums[i] !== 0){
            let temp = nums[swapIndex];
            nums[swapIndex] = nums[i];
            nums[i] = temp;
            swapIndex++;
        }
    }
};

let nums = [0,1,0,3,12];

moveZeroes(nums);
console.log(nums);

nums = [0]
moveZeroes(nums);
console.log(nums);

nums = [1]
moveZeroes(nums);
console.log(nums);

nums =[1,0]

moveZeroes(nums);
console.log(nums);

nums = [2,1]

moveZeroes(nums);
console.log(nums);