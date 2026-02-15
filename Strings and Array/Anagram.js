//Sorting------------------------------------------------------
let sorting=(a)=>{
let temp
let Variable=a.toLowerCase().split('')
for(let i=0;i<Variable.length-1;i++){
    for(let j=0;j<Variable.length-1;j++)
    if(Variable[j]>Variable[j+1]){
    temp=Variable[j+1]
    Variable[j+1]=Variable[j]
    Variable[j]=temp
    }
}
return(Variable)
}

//Anagram Check-----------------------------------------------
let AnagCheck=(w1,w2)=>{
if(w1.join('') === w2.join('')){
    console.log("given words are anagram")
}
else
{
     console.log("given words are not anagram")
}
}

let s1="listen"
let s2="Silent"
let s3="hello"
let s4="world"

SortA=sorting(s1)
SortB=sorting(s2)
console.log("to check words:"+s1+" & "+s2)
AnagCheck(SortA,SortB)

SortA=sorting(s3)
SortB=sorting(s4)
console.log("to check words:"+s3+" & "+s4)
AnagCheck(SortA,SortB)

