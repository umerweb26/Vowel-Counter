let text = prompt("Enter any text");
let vowels = "aeiouAEIOU";
let vowelCount = 0;

for (let i=0; i < text.length; i++){
    if (vowels.includes(text[i])) {
        vowelCount++;
    }
}

alert("total number of vowels: " + vowelCount);