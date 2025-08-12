interface IProductA {
    operationA() : string;
}
interface IProductB {
    operationB() : string;
    combinedOperation(collaborator: IProductA) : string;
}

interface IFactory {
  createProductA(): IProductA;
  createProductB(): IProductB;
}

class ProductA implements IProductA {
    public operationA(): string {
        return "This is the result of Operation A";
    }
}

class ProductB implements IProductB {
    public operationB(): string {
        return "This is the result of Operation B";
    }

    public combinedOperation(collaborator: IProductA): string {
        const result = collaborator.operationA();
        return `The result of Product B Collobrating with (${result})`;
    }
}

class Factory implements IFactory {
    createProductA(): IProductA {
        return new ProductA();
    }
    createProductB(): IProductB {
        return new ProductB
    }
}

const factory = new Factory();
const prodA = factory.createProductA()
console.log(prodA.operationA());

const prodB = factory.createProductB();
console.log(prodB.combinedOperation(prodA))
console.log(prodB.operationB())






// gui - window and mac
interface Button {
  render(): void;
  onClick(f: Function): void;
}

interface Checkbox {
  render(): void;
  toggle(): void;
}

interface GUIFactory {
  createButton(): Button;
  createCheckbox(button: Button): Checkbox;
}

class WindowsButton implements Button {
  public render(): void {
    console.log("Render a button in Windows Style");
  }
  public onClick(f: Function): void {
    console.log("Windows button was clicked");
    f();
  }
}

class WindowsCheckbox implements Checkbox {
  constructor(private button: Button) {}

  public render(): void {
    console.log("Render a checkbox in Windows Style");
  }

  toggle(): void {
    this.button.onClick(() => {
      console.log("Windows checkbox toggled");
    });
  }
}

class MacOSButton implements Button {
  public render(): void {
    console.log("Render a button in MacOS Style");
  }
  public onClick(f: Function): void {
    console.log("MacOS button was clicked");
    f();
  }
}

class MacOSCheckbox implements Checkbox {
  constructor(private button: Button) {}

  public render(): void {
    console.log("Render a checkbox in MacOS Style");
  }

  toggle(): void {
    this.button.onClick(() => {
      console.log("MacOS checkbox toggled");
    });
  }
}

class WindowsFactory implements GUIFactory {
  public createButton(): Button {
    return new WindowsButton();
  }
  public createCheckbox(button: Button): Checkbox {
    return new WindowsCheckbox(button);
  }
}

class MacOsFactory implements GUIFactory {
  public createButton(): Button {
    return new MacOSButton();
  }
  public createCheckbox(button: Button): Checkbox {
    return new MacOSCheckbox(button);
  }
}

function renderUI(factory: GUIFactory) {
    const button = factory.createButton();
    const checkbox = factory.createCheckbox(button);

    button.render();
    checkbox.render();

    button.onClick(() => {
        console.log("button clicked")
    })
    checkbox.toggle();
}

renderUI(new WindowsFactory());
renderUI(new MacOsFactory());