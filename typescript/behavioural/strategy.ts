interface PaymentStrategy {
    pay(amount : number) : void;
}

class PayPal implements PaymentStrategy {
    pay(amount: number): void {
        console.log(`Amount ${amount} paid using PayPal`)
    }
}

class Card implements PaymentStrategy {
    pay(amount: number): void {
        console.log(`Amount ${amount} paid using Card`)
    }
}

class Bitcoin implements PaymentStrategy {
    pay(amount: number): void {
        console.log(`Amount ${amount} paid using Bitcoin`)
    }
}

class ShoppingCart {
    private amount : number = 0;
    
    constructor (private strategy: PaymentStrategy) {}

    setPaymentStrategy(strategy : PaymentStrategy) {
        this.strategy = strategy;
    }

    addToCart(value : number) : void {
        this.amount += value;
    }

    checkout() : void {
        this.strategy.pay(this.amount);
    }
}


const bitcoinPayment = new Bitcoin();
const cart = new ShoppingCart(bitcoinPayment)
cart.addToCart(10);
cart.addToCart(20);
cart.checkout();

cart.setPaymentStrategy(new Card())
cart.addToCart(5);
cart.checkout()