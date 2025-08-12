class Singleton {
    private static instance : Singleton;
    // staic allow to access property without instiating
    private static _value : number;

    private constructor() {}

    public static getInstance(): Singleton {
        //check if instance exists
        if (!Singleton.instance) {
            Singleton.instance = new Singleton();
        }
        return this.instance
    }

    set value(value: number) {
        Singleton._value = value
    }

    get value() {
        return Singleton._value
    }
}

let instance1 = Singleton.getInstance()
let instance2 = Singleton.getInstance()
instance1.value = 10;
console.log(instance2.value)


// REal world example
class Logger {
    private static instance : Logger;

    private constructor() {}

    public static getInstance() : Logger {
        if (!Logger.instance) {
            Logger.instance = new Logger()
        }
        return Logger.instance
    }

    public log(message: string) : void {
        const timestamp = new Date();
        console.log(`${timestamp.toLocaleTimeString()} : ${message}`)
    }
}

let instance = Logger.getInstance()
instance.log("First Message")

let newInstance = Logger.getInstance()
newInstance.log("Second Message")

console.log(instance === newInstance)