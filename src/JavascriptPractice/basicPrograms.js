//Reverse of String
function stringReverse(str) {
    let reversed = '';
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }
    return reversed;
}
console.log(stringReverse("Ashvani Kumar Sagun"));


//Palindrome

function isPalindrome(str) {
    let reversed = '';

    for (let j = str.length - 1; j >= 0; j--) {
        reversed += str[j]
    }
    if (str === reversed) {
        console.log('Palindrome')
    } else {
        console.log('Not Palindrome')
    }
}
isPalindrome("madam")