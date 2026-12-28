          /*  */
const paragraph = "js is the backbone of the internet. It was created in 1995. Before js, websites were so boring."

// paragraph.replace(pattern, replacement)
console.log(paragraph.replace('js', 'JS'))
// JS is the backbone of the internet. It was created in 1995. Before js, websites were so boring.

console.log(paragraph.replaceAll('js', 'JS'))
// JS is the backbone of the internet. It was created in 1995. Before JS, websites were so boring.

          /* */
const sentence = "i want to Australia and i saw a shark"
/*
Challenge:
    1. Change the lowercase i's to uppercase.
*/
console.log(sentence.replaceAll('i', 'I'))
// I want to AustralIa and I saw a shark

console.log(sentence.replaceAll(/\b(i)\b/g, 'I'))
// I want to Australia and I saw a shark

          /* */
const statement = "I love you with all my heart!"

console.log(statement.replaceAll(/\b(love|heart)\b/g, function(match){
    // console.log(match)
    return `${match} 💚`
}))

console.log(statement.replaceAll(/\b(love|heart)\b/g, function(){
    return `💚`
}))

          /* */
const challenge = "javaScript is the backbone of the internet. it was created in 1995. before JS, websites were so boring"

/*
Challenge:
    1. Use replaceAll and regex to ensure the first 
       character of each sentence is uppercase.
       You will need to use a string method which converts
       characters to uppercase.
*/
// const text = "hello world. this is a test! does it work? yes.";
// const result = text.replaceAll(/(^\s*|[.!?]\s+)([a-z])/g, (match, prefix, letter) => {
//   return prefix + letter.toUpperCase();
// });
// console.log(result);

console.log(challenge.replaceAll(/(^\s*|[.!?]\s+)([a-z])/g, function(match){
    return match.toUpperCase()
}))
// JavaScript is the backbone of the internet. It was created in 1995. Before JS, websites were so boring

// console.log(challenge.replaceAll(/(^\s*|[.!?]\s+)([a-z])/, function(match){
//     return match.toUpperCase()
// }))
// index.js:56 Uncaught TypeError: String.prototype.replaceAll called with a non-global RegExp argument
//  at String.replaceAll (<anonymous>)

                        // remove All               g = global
console.log(challenge.replace(/(^\s*|[.!?]\s+)([a-z])/g, function(match){
    return match.toUpperCase()
}))
// JavaScript is the backbone of the internet. It was created in 1995. Before JS, websites were so boring