// NOTE: The following input values will be used for testing your solution.
// most_frequent(list1) should return 1
let list = [1, 3, 1, 3, 2, 1]
console.log(most_frequent(list))
// most_frequent(let list2) should return 3
list = [3, 3, 1, 3, 2, 1]
console.log(most_frequent(list))

// most_frequent(list) should return None
list = []
console.log(most_frequent(list))

// most_frequent(list) should return 0
list = [0]
console.log(most_frequent(list))

// most_frequent(list) should return -1
list = [0, -1, 10, 10, -1, 10, -1, -1, -1, 1]
console.log(most_frequent(list))


function most_frequent(list = []){
    if(list.length <= 0) return 'None';

    let store = {};
    for(let elem of list){
        if(store[elem] ){
            store[elem] = store[elem]+1;
        } else {
            store[elem] = 1
        }
    }
    let largest = 0;
    let elem = 0;

    for(let keys in store){
        if(store[keys] > largest){
            largest = store[keys]
            elem = keys;
        }
    }
    return `occurence ${largest} of element ${elem}`

}