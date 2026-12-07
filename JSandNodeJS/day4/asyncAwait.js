function walkDog() {
    return new Promise((resolve,reject) => {
        
        setTimeout(() => {
            const trashTakeOut = true
           if(trashTakeOut){
                resolve("Walk Dog completed")
             }
            else {
                 reject ("Walking Dog didn't completed")
             }
        
     }, 2000)
      })
 }
 function cleanKitchen() {
   
     return new Promise((resolve,reject) => {
         setTimeout(() => {
              const cleanKitchenTask = false
             if(cleanKitchenTask){
                resolve("Kitchen cleaning Completed")
             }
            else {
                 reject("Cleaning not completed")
             }
        
     }, 1500)
     })
 }
 function cleanRoom() {
     return new Promise((resolve,reject) => {
         
         setTimeout(()=> {
             const cleanroomTask = true
             if(cleanroomTask) {
                 resolve("Room Cleaned")
             }
             else {
                 reject("Room not Cleaned")
             }
        
     }, 1000)
     })
 }

//  walkDog().then(value => {
//      console.log(value)
//      return cleanKitchen()
//  })
 //.then( () => {
     
 //    return cleanRoom()
 //})
// .then(value => {
//     console.log(value)
//     console.log("Tasks completed")
// })
// .catch((error) => {
//     console.log(error)
// })
//cleanKitchen(cleanRoom)

async function doChores() {
    try {
    const walkDogresult = await walkDog()
    console.log(walkDogresult)
    const kitchenCleanResult = await cleanKitchen()
    console.log(kitchenCleanResult)
    const roomCleanResult = await cleanRoom()
    console.log(roomCleanResult)
    }
    catch(error) {
        console.log(error)
    };
     
}
doChores()

async function greet() {
    return "Hello JavaScript";
}

console.log(greet());
greet().then((result) => {
    console.log(result);
});