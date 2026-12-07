// function walkDog() {
//     return new Promise((resolve,reject) => {
        
//         setTimeout(() => {
//             const trashTakeOut = true
//             if(trashTakeOut){
//                  resolve("Walk Dog completed")
//             }
//             else {
//                 reject ("Walking Dog didn't completed")
//             }
        
//     }, 2000)
//       })
// }
// function cleanKitchen() {
   
//     return new Promise((resolve,reject) => {
//         setTimeout(() => {
//              const cleanKitchenTask = true
//             if(cleanKitchenTask){
//                 resolve("Kitchen cleaning Completed")
//             }
//             else {
//                 reject("Cleaning not completed")
//             }
        
//     }, 1500)
//     })
// }
// function cleanRoom() {
//     return new Promise((resolve,reject) => {
         
//         setTimeout(()=> {
//             const cleanroomTask = true
//             if(cleanroomTask) {
//                 resolve("Room Cleaned")
//             }
//             else {
//                 reject("Room not Cleaned")
//             }
        
//     }, 1000)
//     })
// }

// walkDog().then(value => {
//     console.log(value)
//     return cleanKitchen()
// })
// .then( () => {
     
//     return cleanRoom()
// })
// .then(value => {
//     console.log(value)
//     console.log("Tasks completed")
// })
// .catch((error) => {
//     console.log(error)
// })
//cleanKitchen(cleanRoom)


// const newPromise = new Promise((resolve,reject) => {
//     resolve("Your order is confirmed")
// })
// newPromise.then((result) => {
//     console.log(result)
// })

// const paymentPromise = new Promise((resolve,reject) => {
//     reject("Payment Failed")
// })
// paymentPromise.catch((error) => {
//     console.log(error)
// })


function orderPlace() {
    return new Promise((resolve,reject) => {
    const orderPlaced = true 
    if(orderPlaced){
    resolve("Order placed")
    }
    else {
        reject("Order not placed")
    }
})
}
function payment() {
   return new Promise((resolve,reject) => {
        const paymentProcess = true
        if(paymentProcess){
        resolve("Payment successful")
        }
        else {
            reject("Payment Failed")
        }
    })
}
function packing() {
    return new Promise((resolve,reject) => {
        const packageDone = false
        if(packageDone){
        resolve("Product packed")
        }
        else {
            reject("Product not packed")
        }
    })
}
function shipping() {
    return new Promise((resolve,reject) => {
        const isShipped = true
        if(isShipped) {
        resolve("Order shipped")
        }
        else {
            reject("Order not shipped")
        }
    })
}
orderPlace().then((value) => {
    console.log(value)
    return payment()
})
.then((value) => {
    console.log(value) 
    return packing()})
.then((value) => {
    console.log(value)
    return shipping()})
.then((value) => {console.log(value)})
.catch((error) => {
    console.log(error)
})
.finally(() => {console.log("Session Completed")})