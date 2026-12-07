try {
    throw new Error("Invalid input");
}
catch(error) {
    console.log(error.message);
    console.log(error.name);
}