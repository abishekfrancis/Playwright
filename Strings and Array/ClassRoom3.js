let empname="AbishekFrancisa"
let name1=empname.toLowerCase()
console.log(name1)
let targetchar='a'
let count=0

for(let i=0;i<empname.length;i++){
    if(name1.charAt(i) == targetchar)
        count++
}

console.log(count)