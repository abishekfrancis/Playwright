//categorize a number as positive, negative, or zero using conditional statements in JavaScript. 
const NumType = (a) =>{
    if(a==0)
        return("number is zero- neutral")
    else if(a<0)
        return("number is negative")
    else if(a>0)
        return("number is positive")
}

console.log(NumType(0))