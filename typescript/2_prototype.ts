interface UserDetails {
    name :string;
    age: number;
    email: string;
}

interface Prototype {
    clone() : Prototype ;
    getUserDetails() : UserDetails;
}

class ConcretePrototype implements Prototype {
    constructor(private user : UserDetails) {};

    //important 
    clone(): Prototype {
        const clone = Object.create(this)
        clone.user = {...this.user}
        return clone
    }
    getUserDetails(): UserDetails {
        return this.user
    }
}

let user1 = new ConcretePrototype({
    name : 'john',
    age: 30,
    email : 'john@example.com'
})

let user2 = user1.clone();
console.log(user2.getUserDetails())


//Real world 

interface shapeProperties {
    color : string;
    x : number;
    y : number;
}

abstract class Shape {
    constructor (public properties : shapeProperties) {};
    abstract clone() :  Shape;  
}

class Rectangle extends Shape { 
    constructor(public properties: shapeProperties ,public width: number, public height: number) {
        super(properties)
    }

    clone(): Shape {
        let clonedProperties : shapeProperties = {
            color : this.properties.color,
            x : this.properties.x,
            y : this.properties.y
        }

        return new Rectangle(clonedProperties, this.width, this.height)
    }
}

class Circle extends Shape {
    constructor(public properties: shapeProperties , public radius : number) {
        super(properties);
    }

    clone(): Shape {
        let clonedProperties : shapeProperties = {
            color : this.properties.color,
            x : this.properties.x,
            y : this.properties.y
        }

        return new Circle(clonedProperties , this.radius)
    }
}

const rectangle : Shape = new Rectangle ({
        color : "red",
        x  : 20,
        y : 100,
    } 
    , 10 
    , 20
)

let anotherRec : Shape = rectangle.clone();
anotherRec.properties.color = 'blue'
console.log(rectangle.properties.color)
console.log(anotherRec.properties.color)

// this proves 2 different instances , cloned all properties and changed one wanted




/// shallow copy and deep copy
let original = {
  name: "John",
  address: {
    street: "123 Main St",
    city: "New York",
  },
};

let shallowCopy = {...original}
shallowCopy.name = 'harshita'
console.log(original.name) // john 

shallowCopy.address.city = 'los angeles'
console.log(original.address.city) // los angeles -> changed for nested 



let deepCopy = JSON.parse(JSON.stringify(original))
deepCopy.address.city = 'san fransico'
console.log(original.address.city)
