let s1="Hellow world"
let s2=" fly me  to  the moon "
let s3="doney"

const LastWord=(str)=>{
let str1=str.trim().split(" ")
console.log(str1)
let len=str1.length-1
let str2=str1[len]

console.log("length of the last word is "+str2.length)
}

LastWord(s2)
LastWord(s1)
LastWord(s3)


