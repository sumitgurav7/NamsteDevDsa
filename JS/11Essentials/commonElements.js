// NOTE: The following input values will be used for testing your solution.
let list_1 = [1, 3, 4, 6, 7, 9]
let list_2 = [1, 2, 4, 5, 9, 10]
// common_elements(list_1, list_2) should return [1, 4, 9] (a list).
console.log(common_elements(list_1, list_2));

list_1 = [1, 2, 9, 10, 11, 12]
list_2 = [0, 1, 2, 3, 4, 5, 8, 9, 10, 12, 14, 15]
// common_elements(list_1, list_2) should return [1, 2, 9, 10, 12] (a list).
console.log(common_elements(list_1, list_2));

list_1 = [0, 1, 2, 3, 4, 5]
list_2 = [6, 7, 8, 9, 10, 11]
// common_elements(list_1, list_2) should return [] (an empty list).
console.log(common_elements(list_1, list_2));


function unique_elements(list1=[], list2=[]){
    let res = [];
    let store = {};
    let len1 = 0;
    let len2 = 0;
    while(len1 < list1.length || len2 < list2.length  ){
        let ele1 = list2[len1];
        let ele2 = list2[len2]
         if(ele1 >= (-Infinity) && !store[ele1]){
            store[ele1] = true;
            res.push(ele1);

        }
        len1++;

        if(ele2 >= (-Infinity) && !store[ele2]){
            store[ele1] = true
            res.push(ele2)
        }
        len2++;
        
    }
    return res;
}

function common_elements(list1=[], list2=[]){
    let res = [];
    let len1 = 0;
    let len2 = 0;
    while(len1 < list1.length && len2 < list2.length  ){
        if(list1[len1] == list2[len2]){
            res.push(list1[len1]);
            len1++;
            len2++;
        } else if(list1[len1] > list2[len2]){
            len2++;
        } else if(list1[len1] < list2[len2]){
            len1++;
        }
    }
    return res;
}