import {AbstractAuthHandler} from "~/utils/auth/AbstractAuthHandler";
import type {AuthenticationValidator} from "~/utils/auth/AuthenticationValidator";

export class LoginHandler extends AbstractAuthHandler {

    public async handle(authValidator: AuthenticationValidator): Promise<AuthenticationValidator> {
        switch (authValidator.routeName) {
            case 'login': {
                const res: any = await $fetch('/api/login', {
                    method: 'post',
                    body: {
                        token: authValidator.routeQuery?.token,
                        ts: new Date().getTime()
                    },
                });
                const errorCode = res?.errorCode;
                if (errorCode) {
                    authValidator.cookies.token = res.data?.loginToken;
                    authValidator.cookies.user_id = res.data?.userId;
                    authValidator.cookies.expired = res.data?.expired;

                    authValidator.routeNavigate = '/';
                    authValidator.statusCode = '200';
                }
                break;
            }
            case 'login-qr': {
                const {token, user_id, expired} = authValidator.routeQuery;
                authValidator.cookies.token = token;
                authValidator.cookies.user_id = user_id;
                authValidator.cookies.expired = expired;

                authValidator.routeNavigate = '/';
                authValidator.statusCode = '200';
            }
        }
        return super.handle(authValidator);
    }
}