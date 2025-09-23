function sum(array, index){
    if(index == undefined){
        index = array.length-1;
    }
    if(index == 0){
        return array[0]
    }
    return array[index] + sum(array, --index)
}

function sumOfOdds(array, index){
    if(index == undefined){
        index = array.length-1;
    }
    if(index == 0){
        return array[0]
    }
    let curr = array[index]
    if(curr%2 == 0){
        return sumOfOdds(array, --index)
    }
    return curr + sumOfOdds(array, --index)
}

let arr = [5,3,2,0,1];
console.log(sumOfOdds(arr))
