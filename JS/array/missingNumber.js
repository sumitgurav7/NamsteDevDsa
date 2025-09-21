/**
 * @param {number[]} nums
 * @return {number}
 */
var missingNumber = function(nums) {
    nums.sort((a,b)=> {
        if (a<b) {
            return -1
        }
        return 1
    } );;
    for(let i =0; i<nums.length-1; i++){
        if((nums[i+1]-nums[i]) >=2){
            return nums[i]+1
        }

    }
    if(nums[0] !== 0){
        return 0;
    }
    return nums[nums.length-1]+1;
};

/**
 * @param {number[]} nums
 * @return {number}
 */
var missingNumber = function(nums) {
    let len = nums.length;
    let totalSum =(len*(len+1))/2;
    let actualSum = 0;
    for(let num of nums){
        actualSum = actualSum+num
    }
    return totalSum-actualSum;
};

let nums = [3,0,1];

console.log(missingNumber(nums))
nums =[45,35,38,13,12,23,48,15,44,21,43,26,6,37,1,19,22,3,11,32,4,16,28,49,29,36,33,8,9,39,46,17,41,7,2,5,27,20,40,34,30,25,47,0,31,42,24,10,14]
console.log(missingNumber(nums))

