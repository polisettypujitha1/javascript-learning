const checkAge = new Promise((resolve,reject) => {
    const age = 20
    if(age >= 18) {
        resolve("Eligible to vote")
    }
    else {
        reject("Not eligible to vote")
        
    }
})
checkAge.then((value)=> {
     console.log(value)
})
checkAge.catch((error) => {
        console.log("Error:", error);
})
// console.log(checkAge)