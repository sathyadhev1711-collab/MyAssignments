let word = "madam";
let reversed = "";

for (let i = word.length - 1; i >= 0; i--) {
    reversed += word[i];
}

if (word === reversed) {
    console.log(word + " is a Palindrome");
} else {
    console.log(word + " is not a Palindrome");
}