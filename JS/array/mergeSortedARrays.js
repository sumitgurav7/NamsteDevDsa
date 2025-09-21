// /**
//  * @param {number[]} nums1
//  * @param {number} m
//  * @param {number[]} nums2
//  * @param {number} n
//  * @return {void} Do not return anything, modify nums1 in-place instead.
//  */
// var merge = function(nums1, m, nums2, n) {
//     for(let i = m, j = 0; i<(m+n); i++, j++){
//         nums1[i] = nums2[j];
//     }
//     nums1.sort((a,b)=> {
//         if (a<b) {
//             return -1
//         }
//         return 1
//     } );
// };

/**
 * @param {number[]} nums1
 * @param {number} m
 * @param {number[]} nums2
 * @param {number} n
 * @return {void} Do not return anything, modify nums1 in-place instead.
 */
var merge = function(nums1, m, nums2, n) {
    let temp = [];
    for(let i = 0; i < m; i++){
        temp.push(nums1[i]);
    }
    let j = 0
    let k = 0;
    for(let i = 0; i<nums1.length; i++){
        if(temp[j]<=nums2[k] || nums2[k] ==undefined){
            nums1[i] = temp[j];
            j++;
        } else if(temp[j] > nums2[k] || temp[j] == undefined){
            nums1[i] = nums2[k];
            k++;
        }
    }
};

/**
 * @param {number[]} nums1
 * @param {number} m
 * @param {number[]} nums2
 * @param {number} n
 * @return {void} Do not return anything, modify nums1 in-place instead.
 */
var merge = function(nums1, m, nums2, n) {
    let p1 = m-1;
    let p2 = n-1;
    for(let i = m+n-1; i >= 0; i--){
        if(p1<0 && p2< 0) {break;}
        if(p1 < 0 && p2 >= 0){
            nums1[i] = nums2[p2];
            p2--;
        }else if(p1>=0 && p2<0){
            nums1[i] = nums1[p1];
            p1--;
        }
        else if(nums1[p1] >= nums2[p2] ){
            nums1[i] = nums1[p1];
            p1--;
        } else if(nums1[p1]<=nums2[p2]){
            nums1[i] = nums2[p2];
            p2--;
        }
    }
};

let nums1 = [1,2,3,0,0,0], m = 3, nums2 = [2,5,6], n = 3
merge(nums1, m, nums2, n);
console.log(nums1);

nums1 = [1], m = 1, nums2 = [], n = 0

merge(nums1, m, nums2, n);
console.log(nums1);

nums1 = [0], m = 0, nums2 = [1], n = 1
merge(nums1, m, nums2, n);
console.log(nums1);

nums1 = [-10,-10,-9,-9,-9,-8,-8,-7,-7,-7,-6,-6,-6,-6,-6,-6,-6,-5,-5,-5,-4,-4,-4,-3,-3,-2,-2,-1,-1,0,1,1,1,2,2,2,3,3,3,4,5,5,6,6,6,6,7,7,7,7,8,9,9,9,9,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]
m = 55
nums2 = [-10,-10,-9,-9,-9,-9,-8,-8,-8,-8,-8,-7,-7,-7,-7,-7,-7,-7,-7,-6,-6,-6,-6,-5,-5,-5,-5,-5,-4,-4,-4,-4,-4,-3,-3,-3,-2,-2,-2,-2,-2,-2,-2,-1,-1,-1,0,0,0,0,0,1,1,1,2,2,2,2,2,2,2,2,3,3,3,3,4,4,4,4,4,4,4,5,5,5,5,5,5,6,6,6,6,6,7,7,7,7,7,7,7,8,8,8,8,9,9,9,9] 
n = 99
merge(nums1, m, nums2, n);
console.log(nums1);