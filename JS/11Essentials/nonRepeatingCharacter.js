console.log(non_repeating("abcab")); // should return 'c'
console.log(non_repeating("abab")); // should return None
console.log(non_repeating("aabbbc")); // should return 'c'
console.log(non_repeating("aabbdbc")); // should return 'd'

function non_repeating(s='') {
    const charCount = {};
    for (let char of s) {
        charCount[char] = (charCount[char] || 0) + 1;
    }
    for (let char in charCount) {
        if (charCount[char] === 1) {
            return char;
        }
    }
    return 'None';
}