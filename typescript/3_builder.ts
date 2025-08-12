interface Builder {
    setA() : void;
    setB() : void;
    setC() : void;
}

class Product {
    private parts: string[] = [];

    public add(part: string) {
        this.parts.push(part)
    }

    public listparts() : void {
        console.log(`Product parts : ${this.parts.join(", ")}`)
    }
}

class ConcreteBuilder implements Builder {
    private product! : Product;

    constructor () {
        this.reset();
    }

    public reset() : void {
        this.product = new Product();
    }

    setA(): void {
        console.log('PartA')
    }

    setB(): void {
        console.log('PartB')
    }

    setC(): void {
        console.log('PartC')
    }

    public getResults() : Product {
        const result = this.product;
        this.reset();
        return result;
    }
}


class Director {
    private builder! : Builder;
    public setBuilder(builder : Builder) : void {
        this.builder = builder;
    }

    public buildMinimumProduct() : void {
        this.builder.setA();
    }

    public buildFullProduct() : void {
        this.builder.setA();
        this.builder.setB();
        this.builder.setC();
    }
}

const builder = new ConcreteBuilder();
const director = new Director();

director.setBuilder(builder);

director.buildMinimumProduct();
let minProduct = builder.getResults();
console.log(minProduct)



/// example - user

class User {
    public name?: string;
    public age?: number;
    public email?: string;

    public showInfo(){
        console.log(`Name: ${this.name} Age: ${this.age} Email:${this.email}`)
    }
}

class userBuilder {
    constructor(public user : User) {};

    setName(name : string) : void {
        this.user.name = name;
    }
    setAge(age: number): void {
        this.user.age = age;
    }
    setEmail(email: string): void {
        this.user.email = email;
    }

    build() : User {
        return this.user
    }
}
