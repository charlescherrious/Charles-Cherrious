
function countVowels(sentence) {
    let vowelCount = 0;
    const vowels = ['a', 'e', 'i', 'o', 'u'];
    const lowerSentence = sentence.toLowerCase();
    
    for (let i = 0; i < lowerSentence.length; i++) {
        const currentChar = lowerSentence[i];
        if (vowels.includes(currentChar)) {
            vowelCount++;
        }
    }
    
    return vowelCount;
}
let input = "Hello Cherrious";
let result = countVowels(input);
console.log(`Number of vowels are: ${result}`);