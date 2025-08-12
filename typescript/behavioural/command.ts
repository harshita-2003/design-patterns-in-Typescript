interface ICommand {
    execute() : void;
    undo() : void;
}

class Light {
    public turnOn() : void {
        console.log("Light turned On")
    }
    public turnOf() :void {
        console.log("Light turned Off");
    }
}

class turnOnCommand implements ICommand {
    constructor(private light: Light) {}

    execute(): void {
        this.light.turnOn();
        //Could be a accumalation of multiple commands
    }

    undo(): void {
        this.light.turnOf();
        //undo command in case of fallback
    }
}

class turnOffCommand implements ICommand {
    constructor(private light: Light) {}

    execute(): void {
        this.light.turnOf();
    }

    undo(): void {
        this.light.turnOn();
    }
}

class simpleRemoteControl {
    private currentCommand! : ICommand;
    private undoCommand! : ICommand;
    private commandQueue : ICommand[] = [];

    public setCommand(command : ICommand): void {
        this.undoCommand = this.currentCommand;
        this.currentCommand = command;
        this.commandQueue.push(command);
    }

    public buttonWasPressed() : void {
        if (this.commandQueue.length) {
            const command = this.commandQueue.shift();
            command?.execute();
        }
    }

    public undoButtonPressed() : void {
        this.undoCommand.execute();
    }

    public hasCommands() : boolean {
        return this.commandQueue.length > 0;
    }
}


//client code 
const remote : simpleRemoteControl = new simpleRemoteControl();
const light : Light = new Light();

remote.setCommand(new turnOnCommand(light));
remote.buttonWasPressed();

remote.setCommand(new turnOffCommand(light));
remote.buttonWasPressed();

remote.undoButtonPressed();

// create a command queue
remote.setCommand(new turnOnCommand(light));
remote.setCommand(new turnOffCommand(light));

while(remote.hasCommands()){ 
    remote.buttonWasPressed();
}