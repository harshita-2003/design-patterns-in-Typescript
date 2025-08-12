// interface Subject {
//     addObserver(observer : Observer) : void;
//     removeObserver(observer : Observer) : void;
//     notifyObserver(): void;
//     getState() : number;
//     setState(state : number) : void;
// }

// interface Observer {
//     update(subject : Subject) : void;
// }


// class concreteSubject implements Subject {
//     private observers : Observer[] = [];
//     private state : number = 0;

//     addObserver(observer: Observer): void {
//         const doesExist = this.observers.includes(observer)
//         if (doesExist) {
//             throw new Error("Observer Already Exists");
//         }
//         this.observers.push(observer);
//         console.log("Observer Added Successfully")
//     }

//     removeObserver(observer: Observer): void {
//         const index = this.observers.indexOf(observer)
//         if (index === -1) {
//             return console.log("Observer does not exist")
//         }
//         this.observers.splice(index , 1);
//         console.log("Observer removed Successfully")
//     }

//     notifyObserver(): void {
//         this.observers.forEach(ob => ob.update(this))
//     }

//     getState(): number {
//         return this.state;
//     }

//     setState(state: number): void {
//         this.state = state;
//         console.log("State set successfully")
//         this.notifyObserver();
//     }
// }


// class concreteObserver implements Observer {
//     // when state in subject changes -> observers get notified
//     constructor(private id : number) {}

//     public update (subject : Subject) : void {
//         console.log(`Observer ${this.id} updated, new state: ${subject.getState()}`)
//     }
// }


// const subject = new concreteSubject();
// const observer1 = new concreteObserver(1);
// subject.addObserver(observer1)

// const observer2 = new concreteObserver(2);
// subject.addObserver(observer2)

// subject.setState(10)





interface Subject {
    addObserver(observer : Observer) : void;
    removeObserver(observer : Observer) : void;
    notifyObservers() : void;
}

interface Observer {
    update(temperature:number, humidity:number, pressure:number) : void;
}

class WeatherData implements Subject {
    private observers : Observer[] = [];
    private temp : number;
    private humidity : number;
    private pressure : number;

    addObserver(observer: Observer): void {
        const isExists = this.observers.includes(observer);
        if (isExists) {
            console.log("Observer already exists")
        }
        this.observers.push(observer);
    }
    removeObserver(observer: Observer): void {
        const index = this.observers.indexOf(observer);
        if (index === -1) {
            console.log("Observer doesn't exist")
        }
        this.observers.splice(index , 1);
    }
    notifyObservers(): void {
        this.observers.forEach(ob => ob.update(this.temp,this.humidity,this.pressure))
    }
    public setMeasurements (temperature:number, humidity:number, pressure:number) : void {
        this.temp = temperature;
        this.humidity = humidity;
        this.pressure = pressure;
        this.notifyObservers();
    }
}

class currentConditionDisplay implements Observer {
    private temp : number;
    private humidity : number;
    private pressure : number;

    constructor(private weatherData : Subject) {
        this.weatherData.addObserver(this);
    }

    update(temperature:number, humidity:number, pressure:number): void {
        this.temp = temperature;
        this.humidity = humidity;
        this.pressure = pressure;

        this.displayInfo();
    }

    displayInfo(): void {
        console.log(`Temperature = ${this.temp} Humidity = ${this.humidity} Pressure = ${this.pressure}`)
    }
}

const subject = new WeatherData();
const observer1 = new currentConditionDisplay(subject)
subject.setMeasurements(40 , 30 , 10);