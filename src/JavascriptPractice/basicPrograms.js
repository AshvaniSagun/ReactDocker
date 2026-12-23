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


//Remove Duplicates in Array using set

function removeDuplicates (arr) {

  const abc = new Set([...arr]);
  console.log(abc)

}

removeDuplicates([1,2,3,2,4,5,6,4]);

//Remove Duplicates from Array using complete Program

function removeDuplicatesFromArray (arr) {

    let emptyArray = [];
    let duplicateArray = [];

    for (let i=0; i<arr.length; i++) {

        if(!emptyArray.includes(arr[i])) {
            emptyArray.push(arr[i]);
        } else {
           duplicateArray.push(arr[i])
        }

    }
    console.log(duplicateArray)
     console.log(emptyArray)
}

removeDuplicatesFromArray([1,2,3,2,4,5,6,4]);

//Find Second Largest Number in Array

function secondLargest (arr) {
  let firstLargest = 0;
  let secondLargest = 0;

  for (let i= 0; i<arr.length; i++) {
    if(arr[i] > firstLargest) {
        secondLargest = firstLargest;
        firstLargest = arr[i];
    }
  }
  console.log(secondLargest)
}

secondLargest([1,2,3,6,8,9,10])