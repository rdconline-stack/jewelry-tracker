import type {AuthenticationValidator} from "~/utils/auth/AuthenticationValidator";

interface IAuthHandler {
    setNext(handler: IAuthHandler): IAuthHandler;

    handle(authValidator: AuthenticationValidator): Promise<AuthenticationValidator>;
}
export abstract class AbstractAuthHandler {
    private nextHandler: IAuthHandler | undefined;

    public setNext(handler: IAuthHandler): IAuthHandler {
        this.nextHandler = handler;
        return handler;
    }
    public async handle(authValidator: AuthenticationValidator): Promise<AuthenticationValidator> {
        if(this.nextHandler) {
            return this.nextHandler.handle(authValidator);
        }
        return authValidator;
    }

}