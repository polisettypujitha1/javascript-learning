const path = require("node:path")
const Path = path.join("company","employee","details.txt")
console.log(Path)

const result = path.resolve("company", "employee", "..", "details.txt");

console.log(result);