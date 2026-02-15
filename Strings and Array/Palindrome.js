let word="Radar1"
let Reverse=(lower)=>{
let Lcase=lower.toLowerCase().trim()
let reversed=''
for (let i=Lcase.length-1;i>=0;i--){
reversed=reversed+Lcase[i]
}
return reversed
}

let ToCheckPalindrome=(word,word1)=>{
    word=word.toLowerCase().trim()
    word1=word1.toLowerCase().trim()
    if(word===word1)
        console.log("given word is a palindrome")
    else
        console.log("given word is not a palindrome")
}
let word1=Reverse(word)
console.log("reversed word is")
console.log(word1)
ToCheckPalindrome(word,word1)
