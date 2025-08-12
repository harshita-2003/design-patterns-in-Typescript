interface Coffee {
    cost() : number;
    description() : string;
}
class simpleCoffee implements Coffee {
    constructor(private _cost : number, private _description : string) {}

    cost(): number {
        return this._cost;
    }
    description(): string {
        return this._description;
    }
}

abstract class CoffeeDecorators implements Coffee {
    constructor(protected coffee : Coffee) {}

    public abstract cost() : number;
    public abstract description(): string;
}

class MilkDecorator extends CoffeeDecorators {
    constructor(coffee : Coffee) {
        super(coffee)
    }

    public cost(): number {
        return this.coffee.cost()+20;
    }
    public description(): string {
        return this.coffee.description() + " with added Milk"
    }
}

// let decoratedCoffee: Coffee = new simpleCoffee(10, "simple coffee");
// const milk = new MilkDecorator(decoratedCoffee);

// console.log(milk.cost());
// console.log(milk.description());


let decoratedCoffee : Coffee = new simpleCoffee(10, "simple coffee")
decoratedCoffee = new MilkDecorator(decoratedCoffee)
console.log(decoratedCoffee.cost())
console.log(decoratedCoffee.description())






//// REAL WORLD EXAMPLE 
//// SERVER REQUESTS


interface ServerRequest {
  handle(request: any): void;
}

class BaseServer implements ServerRequest {
  public handle(request: any): void {
    console.log("Handling Request: ", request);
  }
}

abstract class ServerRequestDecorator implements ServerRequest {
  constructor(protected serverRequest: ServerRequest) {}

  abstract handle(request: any): void;
}

class LoggingMiddleware extends ServerRequestDecorator {
  public handle(request: any): void {
    console.log("Logging Request: ", request);
    this.serverRequest.handle(request);
  }
}

class AuthMiddleware extends ServerRequestDecorator {
  public handle(request: any): void {
    if (request.isAuthenticated) {
      console.log("Request is authenticated");
      this.serverRequest.handle(request);
    } else {
      console.log("unAuthorised Access");
    }
  }
}

// Client Code

const request = {
  isAuthenticated: true,
  body: "hello world",
};

let server: ServerRequest = new BaseServer();
server = new LoggingMiddleware(server);
server = new AuthMiddleware(server);
server.handle(request);