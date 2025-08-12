// SOLID PRINCIPLES

// Single Responsibility Principle

class BlogPost {
    title : string;
    content : string;

    constructor(title: string, content:string){
        this.title = title;
        this.content = content;
    }

    createPost() {
    }

    updatePost(){
    }

    deletePost() {
    }

}

class displayPost {

    constructor (public blogpost : BlogPost) {}

    displayHTML() {
        return `<h1>${this.blogpost.title}</h1><p>${this.blogpost.content}`
    }
}



//Open - closed Principle

interface Customer {
    giveDiscount() : number;
    addLoyaltyPoints() : number;
}

class premium implements Customer {
    giveDiscount(): number {
        return 20;
    }
    addLoyaltyPoints(): number {
        return 2
    }
}

class regular implements Customer {
    giveDiscount(): number {
        return 10;
    }
    addLoyaltyPoints(): number {
        return 1;
    }
}

//newly added gold method 
class gold implements Customer {
    giveDiscount(): number {
        return 30;
    }
    addLoyaltyPoints(): number {
        return 3;
    }
}


class discount {
    getDiscount(customerType : Customer) {
        return customerType.giveDiscount()
    }
    getLoyaltyPoints(customerType: Customer) {
        return customerType.addLoyaltyPoints()
    }
}

const prem = new premium()
const dis = new discount()
console.log(dis.getDiscount(prem))
console.log(dis.getLoyaltyPoints(prem))


// Liskov Substitution Principle

abstract class PaymentProcessor {
    abstract processPayment(amount : number) : void;
}

class CreditCard extends PaymentProcessor {
    processPayment(amount: number): void {
        console.log("Payment successful using Credit Card : " + amount)
    }
}

class DebitCard extends PaymentProcessor {
    processPayment(amount: number): void {
        console.log("Payment successful using Debit Card : " + amount)
    }
}

function paymentcall(paymentmode : PaymentProcessor , amount:number) : void {
    paymentmode.processPayment(amount);
}


const credit_payment = new DebitCard();
const debit_payment = new DebitCard();
paymentcall(credit_payment, 1000)
paymentcall(debit_payment, 2000)



// Interface Segregation Principle
interface Post {
    title : string;
    content: string;
}

interface Creating {
    createPost(post : Post) : void;
}

interface Commenting {
    commentPost(comment : Comment) : void;
}

interface Sharing {
    sharingPost(post : Post) : void;
}

class Admin implements Creating,Commenting,Sharing {
    createPost(post : Post): void {
        console.log("post created")
    }
    commentPost(comment : Comment): void {
        console.log("post commented")
    }
    sharingPost(post : Post): void {
        console.log("post shared")
    }
}

class Regular implements Commenting, Sharing {
    commentPost(comment : Comment): void {
        console.log("post commented")
    }
    sharingPost(post : Post): void {
        console.log("post shared")
    }
}



// Dependency Inversion Principle

interface IBdatabase {
    save(data: string): void
}

//low level module
class MysqlDatabase implements IBdatabase {
    save(data: string): void{ 
        console.log(`${data} is saved using MySQL`)
    }
}
class MymongodbDatabase implements IBdatabase {
    save(data: string): void{ 
        console.log(`${data} is saved using MongoDb`)
    }
}

class HighLevelModule {
    constructor(private database : IBdatabase) {}

    execute (data  :string) {
        this.database.save(data)
    }
}

const mysql : MysqlDatabase = new MysqlDatabase()
const mongo : MymongodbDatabase = new MymongodbDatabase();

let user : HighLevelModule = new HighLevelModule(mongo)
user.execute("Harshita")
let post : HighLevelModule = new HighLevelModule(mysql)
user.execute("Post")