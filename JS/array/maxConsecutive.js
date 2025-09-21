/**
 * @param {number[]} nums
 * @return {number}
 */
var findMaxConsecutiveOnes = function(nums) {
    let maxCt = 0;
    let ctr = 0
    for(let num of nums){
        if(num == 1){
            ctr++;
        } else {
            maxCt = Math.max(ctr, maxCt);
            ctr = 0;
        }
    }

    return Math.max(ctr, maxCt);
};

let nums = [1,1,0,1,1,1];
console.log(findMaxConsecutiveOnes(nums));

nums = [1,0,1,1,0,1];
console.log(findMaxConsecutiveOnes(nums));
