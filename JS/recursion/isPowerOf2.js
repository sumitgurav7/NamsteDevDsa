/**
 * @param {number} n
 * @return {boolean}
 */
var isPowerOfTwo = function(n) {
    return recc(n,2);
};

function recc(n, val){
    if(n==val){
        return true
    }
    if(n < val){
        return false
    }
    if(n>val){
        return recc(n, val*2);
    }
}

console.log(isPowerOfTwo(64))