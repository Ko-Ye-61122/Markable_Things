const challenge = "javaScript is the backbone of the internet. it was created in 1995. before JS, websites were so boring"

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


const text = "Please switch off the Wifi before you leave."
                //  i = casesensitive
// const regex = /wifi/gi
const userInput = "wifi"
                // RegExp Constructor 
const regex = new RegExp(userInput, 'gi')

const doesMatch = regex.test(text)  // boolean

console.log(doesMatch)