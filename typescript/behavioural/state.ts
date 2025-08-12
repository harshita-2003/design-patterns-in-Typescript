interface LightState {
    switchState(lightswitch : lightSwitch) : void;
}

class OnState implements LightState {

    public switchState(lightswitch: lightSwitch): void {
        console.log("Light is on , Turning off")
        lightswitch.setState(new OffState())
    }
}

class OffState implements LightState {
    public switchState(lightswitch: lightSwitch): void {
        console.log("Light is off , Turning On")
        lightswitch.setState(new OnState())
    }
}

class lightSwitch {
    constructor(public state : LightState) {}

    setState(state: LightState) : void {
        this.state = state;
    }

    press() : void {
        this.state.switchState(this);
    }
}

//client code

const lightswitch = new lightSwitch(new OnState())
lightswitch.press()
