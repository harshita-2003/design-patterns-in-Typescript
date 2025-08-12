// class ArrayIterator<T> {
//     private position : number = 0;
//     constructor(private collection : T[]) {}

//     public next() : T {
//         let result : T = this.collection[this.position];
//         this.position += 1;
//         return result;
//     }

//     public hasNext() : boolean {
//         return this.position < this.collection.length;
//     }
// }

// const array: number[] = [1, 2, 3, 4, 5, 6];
// const iterator = new ArrayIterator<number>(array)
// console.log(iterator.hasNext())
// console.log(iterator.next())
// console.log(iterator.next())
// console.log(iterator.next())



// const strArray : string[] = ["hello", "world"];
// const it = new ArrayIterator<string>(strArray)
// console.log(it.next())




interface MyIteratorResult<T> {
    value : T | null;
    done : boolean;
}

interface MyIterator<T> {
    next() : MyIteratorResult<T>;
    hasNext() : boolean;
}

interface Collection<T> {
    createIterator() : MyIterator<T>;
}

class User {
    constructor (public name : string) {}
}
//converting array to a iteratable collection 
//implementation

class UserCollection implements Collection<User> {
    constructor(private users : User[]) {}

    createIterator(): MyIterator<User> {
        return new UserIterator(this); 
    }

    getItems() : User[] {
        return this.users;
    }
}

class UserIterator implements MyIterator<User> {
    private position : number = 0;
    
    constructor (private collection : UserCollection) {}

    hasNext(): boolean {
        return this.position < this.collection.getItems().length;
    }

    next(): MyIteratorResult<User> {
        if (this.hasNext()) {
            return {
                value : this.collection.getItems()[this.position++],
                done : false
            }
        } else {
            return {
                value : null,
                done : true
            }
        }
    }
}



const users = [new User("Alice") , new User("Bob"), new User("Charlie")]
const userCollection = new UserCollection(users);

console.log(userCollection.createIterator())
console.log(userCollection.getItems())