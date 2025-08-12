abstract class Car {
  constructor(public model: string, public productionYear: number) {}

  abstract displyCarInfo(): void;
}

class Sedan extends Car {
    public displyCarInfo(): void {
        console.log(
        `This is a Sedan. Model: ${this.model}, Production Year: ${this.productionYear}`
        );
    }
}

class SUV extends Car {
    public displyCarInfo(): void {
        console.log(
        `This is a SUV. Model: ${this.model}, Production Year: ${this.productionYear}`
        );
    }
}

class Hatchback extends Car {
    public displyCarInfo(): void {
        console.log(
        `This is a Hatchback. Model: ${this.model}, Production Year: ${this.productionYear}`
        );
    }
}

class CarFactory {
    public createCar(type: "sedan" | "SUV" | "Hatchback", model: string, productionYear: number) : Car {
        switch(type) {
            case "sedan":
                return new Sedan(model,productionYear);
                
            case "SUV":
                return new SUV(model, productionYear);

            case "Hatchback":
                return new Hatchback(model, productionYear);

            default:
                throw new Error("Invalid car type")
        }
    }
}


const carFactory = new CarFactory();
const result = carFactory.createCar("SUV", "Test" , 2025);
result.displyCarInfo()








// Real World example
abstract class PaymentProcessor {
    constructor(private amount: number) {}

    public abstract processpayment() : void;

    getAmount() {
        return this.amount;
    }
}

class PayPalProcessor extends PaymentProcessor {
    public processpayment(): void {
        console.log(`${this.getAmount()} rs is being processed by Paypal`)
    }
}

class StripeProcessor extends PaymentProcessor {
    public processpayment(): void {
        console.log(`${this.getAmount()} rs is being processed by Stripe`)
    }
}

class BankTransferProcessor extends PaymentProcessor {
    public processpayment(): void {
        console.log(`${this.getAmount()} rs is being processed by Bank`)
    }
}

type paymentMode = 'PayPalProcessor'| 'StripeProcessor' | 'BankTransferProcessor'

class PaymentProcessorFactory {
    public processPay(mode: paymentMode, amount: number): PaymentProcessor {
        switch (mode) {
            case 'PayPalProcessor':
                return new PayPalProcessor(amount);
            case 'BankTransferProcessor':
                return new BankTransferProcessor(amount);
            case 'StripeProcessor':
                return new StripeProcessor(amount);
            default : 
                throw new Error("Invalid Payment Mode");
        }
    }
}

const payment = new PaymentProcessorFactory();
const result2 = payment.processPay('BankTransferProcessor', 5000);
result2.processpayment();