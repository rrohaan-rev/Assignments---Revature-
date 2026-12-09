// Task 8: Count Vowels

function countVowels(str) {
    var count = 0;
    var vowels = "aeiou";
    // change to lowercase so capital letters are also counted
    str = str.toLowerCase();

    for (var i = 0; i < str.length; i++) {
        // check if the letter is in the vowels string
        if (vowels.indexOf(str[i]) != -1) {
            count++;
        }
    }
    return count;
}

var text = "Hello World";
console.log("Number of vowels in '" + text + "': " + countVowels(text));
