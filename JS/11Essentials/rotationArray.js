// NOTE: The following input values will be used for testing your solution.

// --- Original Solution ---
// Time Complexity: O(n)
// Space Complexity: O(1)
// (n = length of the array)
// This approach uses index matching and iteration, but can be error-prone for some edge cases.
list1 = [1, 2, 3, 4, 5, 6, 7]
list2 = [4, 5, 6, 7, 8, 1, 2, 3]
console.log(is_rotation(list1, list2)); // False
list2 = [4, 5, 6, 7, 1, 2, 3]
console.log(is_rotation(list1, list2)); // True
list2 = [4, 5, 6, 9, 1, 2, 3]
console.log(is_rotation(list1, list2)); // False
list2 = [4, 6, 5, 7, 1, 2, 3]
console.log(is_rotation(list1, list2)); // False
list2 = [4, 5, 6, 7, 0, 2, 3]
console.log(is_rotation(list1, list2)); // False
list2 = [1, 2, 3, 4, 5, 6, 7]
console.log(is_rotation(list1, list2)); // True
list2 = [7, 1, 2, 3, 4, 5, 6]
console.log(is_rotation(list1, list2)); // True

function is_rotation(list1 = [], list2 = []) {
    if (list1.length != list2.length) return false;
    if (list1.length == 0 && list2.length == 0) return true;
    let len1 = 0;
    let len2 = 0;
    let comparing = false;
    // find the starting point in list2
    while(len2 < list2.length){
        if(list2[len2] == list1[len1]){
            comparing = true;
            len1++;
            len2++;
        } else if(comparing){
            return false;
        } else {
            len1++;
        }

        if(len1 === list1.length && len2 !=0 ){ len1 = 0; } else if(len1 === list1.length && len2 == 0){ return false;  }

    }
    return true;
}

// --- Suggested Solution (Concatenation) ---
// Time Complexity: O(n)
// Space Complexity: O(n)
// (n = length of the array)
// This approach is robust and simple, especially when there are no duplicate elements.
function is_rotation_concat(list1 = [], list2 = []) {
    if (list1.length !== list2.length) return false;
    if (list1.length === 0) return true;
    const str1 = list1.join(',');
    const str2 = list2.join(',');
    return (str1 + ',' + str1).includes(str2);
}

// Test cases for suggested solution
console.log('--- Suggested Solution ---');
list1 = [1, 2, 3, 4, 5, 6, 7];
list2 = [4, 5, 6, 7, 8, 1, 2, 3];
console.log(is_rotation_concat(list1, list2)); // False
list2 = [4, 5, 6, 7, 1, 2, 3];
console.log(is_rotation_concat(list1, list2)); // True
list2 = [4, 5, 6, 9, 1, 2, 3];
console.log(is_rotation_concat(list1, list2)); // False
list2 = [4, 6, 5, 7, 1, 2, 3];
console.log(is_rotation_concat(list1, list2)); // False
list2 = [4, 5, 6, 7, 0, 2, 3];
console.log(is_rotation_concat(list1, list2)); // False
list2 = [1, 2, 3, 4, 5, 6, 7];
console.log(is_rotation_concat(list1, list2)); // True
list2 = [7, 1, 2, 3, 4, 5, 6];
console.log(is_rotation_concat(list1, list2)); // True