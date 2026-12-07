// function task1(callback) {
//     setTimeout(() => {
//         console.log("Task 1 Completed")
//         callback()
//     },1000)
// }
// function task2(callback) {
//     setTimeout(() => {
//         console.log("Task 2 Completed")
//         callback()
//     },1500)
// }
// function task3(callback) {
//     setTimeout(() => {
//         console.log("Task 3 Completed")
//         callback()
//     },100)
// }
// function task4(callback) {
//     setTimeout(() => {
//         console.log("Task 4 Completed")
//         callback()
//     },150)
// }
// function task5(callback) {
//     setTimeout(() => {
//         console.log("Task 5 Completed")
//         callback()
//     },300)
// }
// task1(() => {
//     task2(() => {
//         task3(()=> {
//             task4(() => {
//                 task5(() => {
//                     console.log("All Tasks completed")
//                 })
//             })
//         })
//     })
// })


function placeOrder(callback) {
    setTimeout(() => {
        console.log("Order placed")
        callback()
    },1000)
}
function processPayment(callback) {
    setTimeout(() => {
        console.log("Payment successful")
        callback()
    },2000)
}
function shipOrder(callback) {
    setTimeout(() => {
        console.log("Order shipped")
        callback()
    },3000)
}
placeOrder(() => {
    processPayment(() => {
        shipOrder(() => {
            console.log("Order Completed")
        })
    })
})