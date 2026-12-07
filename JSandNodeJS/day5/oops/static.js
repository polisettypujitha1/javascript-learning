class Example {
    static number = 12
    static add(a,b) {
        return a+b
    }
    static sub(a,b) {
        return a-b
    }
}
const res1 = Example.add(5,10)
const res2 = Example.sub(10,5)
console.log(res1)
console.log(res2)
console.log(Example.number)
