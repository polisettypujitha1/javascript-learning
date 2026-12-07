function calculate(number1,number2,callback) {
    const res =  number1 + number2
    callback(res)
}

function result(res) {
    console.log(res)
}
calculate(10,15,result)
