console.log(is_one_away("abcde", "abcd")) ; //should return True
console.log(is_one_away("abde", "abcde")) ; //should return True
console.log(is_one_away("a", "a")) ; //should return True
console.log(is_one_away("abcdef", "abqdef")) ; //should return True
console.log(is_one_away("abcdef", "abccef")) ; //should return True
console.log(is_one_away("abcdef", "abcde")) ; //should return True
console.log(is_one_away("aaa", "abc")) ; //should return False
console.log(is_one_away("abcde", "abc")) ; //should return False
console.log(is_one_away("abc", "abcde")) ; //should return False
console.log(is_one_away("abc", "bcc")) ; //should return False

function is_one_away(str1 = "", str2 = "") {
    const len1 = str1.length;
    const len2 = str2.length;
    if (Math.abs(len1 - len2) > 1) return false; // More than one edit needed
    let i = 0, j = 0;
    let foundDifference = false;
    while (i < len1 && j < len2) {
        if (str1[i] !== str2[j]) {
            if (foundDifference) return false; // More than one edit found
            foundDifference = true;
            if (len1 > len2) {
                i++; // Move pointer in longer string
            } else if (len1 < len2) {
                j++; // Move pointer in longer string
            } else {
                i++;
                j++; // Move both pointers for replacement
            }
        } else {
            i++;
            j++; // Move both pointers if characters match
        }
    }
    return true;
}