class Grinder {
    grindBeans() : void {
        console.log('grinding coffee beans')
    }
}
class Boiler {
    boilWater() : void {
        console.log('boiling water')
    }
}
class Brewer {
    brewCoffee() : void {
        console.log('brewing cofee')
    }
}

class CoffeeMakerFacade {
    //private to keep them hidden
    constructor(private grinder : Grinder,private boiler: Boiler, private brewer : Brewer) {}

    public makeCoffee() : void {
        console.log("making coffee...")

        this.grinder.grindBeans();
        this.boiler.boilWater();
        this.brewer.brewCoffee();

        console.log("Coffee Done!! Have a good Day")
    }
}

//client code
let grinder = new Grinder();
let boiler = new Boiler();
let brew = new Brewer();


const coffee =  new CoffeeMakerFacade(grinder, boiler , brew);
coffee.makeCoffee();