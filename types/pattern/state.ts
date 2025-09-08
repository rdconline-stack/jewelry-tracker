import State from "~/components/Statement/State.vue";

class Context {
    private state: State;

    constructor(state: State) {
        this.transitionTo(state);
    }

    public transitionTo(state: State) {
        console.log(`Context: transition to ${(<any>state).constructor.name}.`);
        this.state = state;
        this.state.setContext(this);
    }

    public request1(): void {
        this.state.handle1()
    }

    public request2(): void {
        this.state.handle2();
    }

    public request3(): void {
        this.state.handle3();
    }
}

abstract class State {
    protected context: Context;

    public setContext(context: Context): void {
        this.context = context;
    }

    public abstract handle1(): void;

    public abstract handle2(): void;

    public abstract handle3(): void;
}

class ConcreteStateA extends State {

    handle1(): void {
        console.log('ConcreteStateA handles request1.');
        console.log('ConcreteStateA wants to change the state of the context.');
        this.context.transitionTo(new ConcreteStateB())
    }

    handle2(): void {
        console.log('ConcreteStateA handles request2.');
    }

    handle3(): void {
    }

}

class ConcreteStateB extends State {
    handle1(): void {
    }

    handle2(): void {
    }

    handle3(): void {
    }

}

class OtherState extends State {
    handle1(): void {
    }

    handle2(): void {
    }

    handle3(): void {
    }
}