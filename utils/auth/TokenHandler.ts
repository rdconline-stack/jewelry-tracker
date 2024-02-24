import {AbstractAuthHandler} from "~/utils/auth/AbstractAuthHandler";
import type {AuthenticationValidator} from "~/utils/auth/AuthenticationValidator";

export class TokenHandler extends AbstractAuthHandler {
    public async handle(authValidator: AuthenticationValidator): Promise<AuthenticationValidator> {
        // console.log('token handler', authValidator.cookies);
        if(
            !authValidator.cookies.token ||
            !authValidator.cookies.user_id ||
            !authValidator.cookies.expired ||
            (new Date(authValidator.cookies.expired).getTime() < new Date().getTime())
        ) {
            authValidator.statusCode = '401';
            return authValidator;
        }
        return super.handle(authValidator);
    }
}