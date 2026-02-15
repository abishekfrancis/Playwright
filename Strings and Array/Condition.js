const launchBrowser=(a)=>{
if(a=="chrome"){
    console.log("Browser name is "+a)
}
else if(a=="Edge"){
    console.log("Browser name is "+a)
}
else
    console.log("inside launchBrowser and please input the valid browser name")
}

const runTests=(a)=>{
   switch(a){
    case "smoke":
       console.log("smoke")
       break
    case "regression":
        console.log("Regression")
        break
    case "sanity":
        console.log("Sanity")
        break
    default:
      console.log("smoke")
 }
}
let Browser="chrome"
let Test="sanity"
launchBrowser(Browser)
runTests(Test)