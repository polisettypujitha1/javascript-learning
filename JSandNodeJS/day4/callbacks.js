function welcome(callback) {
callback()
}

function displayMessage() {
    console.log("Welcome to JavaScript")
}
welcome(displayMessage)


function getEmployee( callback,name) {
    callback(name)
}
function display(name){
    console.log("Employee Name: ", name)
}
getEmployee(display,"Rahul")



 setTimeout(() => {
    console.log("Task completed")
 },2000)
 console.log("Task Started")