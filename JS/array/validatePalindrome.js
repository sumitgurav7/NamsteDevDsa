function validatePalindrome(str = '') {
    // Your implementation
    let s = str.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();

    let reverseStr='';
    for(let i =s.length-1; i>=0; i-- ){
        reverseStr = reverseStr+s[i];
    }
    return s == reverseStr
}

//For the purpose of user debugging.
console.log(validatePalindrome("race, a car"));