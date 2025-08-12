interface Handler {
    setNext(handler : Handler): Handler;
    handle(request: string) : string | null
}

class AbstractHandler implements Handler {
    private nextHandler : Handler | null = null;

    setNext(handler: Handler): Handler {
        this.nextHandler = handler;
        // allow convinient chaining
        return handler;
    }

    handle(request: string): string | null {
        if(this.nextHandler) {
            //if it exists -> it passes request to next handler
            return this.nextHandler.handle(request);
        }
        //else null
        return null;
    }
}

class MonkeyHandler extends AbstractHandler {
    public handle(request: string): string | null {
        //request process
        if (request === "banana"){
            console.log("Request Processed !!")
        }
        // request passes to abstract class handle -> to pass to nexthandler if exits
        return super.handle(request)
    }
}

class SquirrelHandler extends AbstractHandler {
    public handle(request: string): string | null {
        if (request === "peanut"){
            console.log("Request Processed !!")
        }
        return super.handle(request)
    }
}

class DodHandler extends AbstractHandler {
    public handle(request: string): string | null {
        if (request === "bone"){
            console.log("Request Processed !!")
        }
        return super.handle(request)
    }
}


//client code
function clientCode(handler: Handler) {
    const foods = ["nut", "banana", "Cup of Coffee", "Meatball","bone"]

    for (const food of foods) {
        console.log(`who want to eat ${food}`)
        const result = handler.handle(food);
        console.log(result ? result : "null");
    }
}

const monkey = new MonkeyHandler();
const squirel = new SquirrelHandler();
const dog = new DodHandler()

//handler set
// monkey.setNext(squirel).setNext(dog);

// clientCode(monkey);



class Order {
  public isValid() {
    return true;
  }

  public applyDiscount() {
    // discount
  }

  public processPayment() {
    return true;
  }

  public ship() {
    // shippingthe order
  }
}

interface Handler2 {
    setNext(handler: Handler2) : Handler2;
    handle(order : Order) : string | null;
}

class AbstractReqHandler implements Handler2 {
    private nextHandler : Handler2 | null;

    setNext(handler: Handler2): Handler2 {
        this.nextHandler = handler;
        return handler;
    }

    handle(order: Order): string | null {
        if(this.nextHandler) {
            return this.nextHandler.handle(order);
        }
        return null;
    }
}

class ValidationHandler extends AbstractReqHandler {
    handle(order: Order): string | null {
        if (order.isValid()) {
            return super.handle(order);
        }
        return "Validation failed"
    }
}

class DiscountHandler extends AbstractReqHandler {
    handle(order: Order): string | null {
        order.applyDiscount();
        return "Discount Applied Successfully"
    }
}

class PaymentHandler extends AbstractReqHandler {
    handle(order: Order): string | null {
        if (order.processPayment()) {
            return super.handle(order);
        }
        return "Payment Process Failed!!"
    }
}

class ShippingHandler extends AbstractReqHandler {
    handle(order: Order): string | null {
        order.ship();
        return "Order Shipped Sucessfully"
    }
}


//client code

const order = new Order();
const orderHandler = new ValidationHandler();

//validation Handler -> Discount Handler -> Payment Handler -> Shipping Handler
orderHandler.setNext(new DiscountHandler()).setNext(new PaymentHandler()).setNext(new ShippingHandler());

console.log(orderHandler.handle(order));