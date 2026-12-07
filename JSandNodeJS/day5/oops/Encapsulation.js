class BankAccount {
     #balance 
     constructor(balance) {
        if(balance < 0) {
            throw new Error ("Invalid Amount")
            
        }
            
            this.#balance = balance
     }
     getBalance(){
        return this.#balance
     }

     deposit(amount){
        if(amount > 0) {
            this.#balance += amount
            console.log("Deposit Successfull")
        } 
        else {
            
            console.log("Deposit Unsuccessfull")
        }
     }

     withdraw(amount) {
        if(amount <= 0) {
            console.log("Amount should be greater than Zero")
        }
        else if(amount > this.#balance) {
            console.log("Insufficient balance")
        }
        else {
            this.#balance -= amount
            console.log("Withdraw Successfull")
        }
     }
    

     
}
 const bankAccount = new BankAccount(-1)
 bankAccount.deposit(0)
 bankAccount.withdraw(300)
 console.log(bankAccount.getBalance())