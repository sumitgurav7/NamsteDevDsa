/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var search = function(nums, target) {
    let startIndex = Math.floor(nums.length/2);
    return bSearch(nums, target, startIndex, nums.length, 0);
};

function bSearch(nums, target, index, max, min){
    if(nums[index] < target){
        let newIndex = Math.floor((max - index)/2) + index;
        if(newIndex == index){return -1};
        return bSearch(nums, target, newIndex, max, index)
    }
    if(nums[index] >  target){
        let newIndex = Math.floor((index-min)/2);
        if(newIndex == index){return -1};
        return bSearch(nums, target, newIndex, index, min)
    }
    if(nums[index] == target){
        return index
    }
}

function bSearch(nums, target, index, max, min){
    let left = 0
    let right = nums.length - 1;
    let middile = Math.floor((left+right)/2);
    while(left <= right){
        if(nums[middile] == target){
            return middile
        }

        if(nums[middile] > target){
            right = middile-1
        } else if(nums[middile] < target){
            left = middile + 1;
        }
        middile = Math.floor((left+right)/2);
    }
    return -1;
}


let nums = [-1,0,3,5,9,12], target = 9
console.log(search(nums, target));

nums = [-1,0,3,5,9,12], target = 2;
console.log(search(nums, target));

nums =
[2,5]
target =5 
console.log(search(nums, target));

