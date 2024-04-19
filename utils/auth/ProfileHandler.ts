import {AbstractAuthHandler} from "~/utils/auth/AbstractAuthHandler";
import type {AuthenticationValidator} from "~/utils/auth/AuthenticationValidator";

export class ProfileHandler extends AbstractAuthHandler {
    public async handle(authValidator: AuthenticationValidator): Promise<AuthenticationValidator> {
        const res = await $fetch('/api/userProfile', {
            // @ts-ignore
            headers: {
                customcookie: JSON.stringify(authValidator.cookies)
            }
        });
        // @ts-ignore
        if (res?.errorCode === '200') {
            // @ts-ignore
            const data = res.data;
            const profile = data.profile;
            const config = data.roleConfig || {};
            const views = [...(config.features || []).map((f:any) => f.id), ...(config.views || []).map((v: any) => v.id)];
            const openAuth = data.isGlobal;
            const authorized = true;
            const userProfile = {id: data.id, profile, config, views, openAuth, authorized};
            authValidator.statusCode = '200';
            authValidator.userProfile = userProfile;
            return authValidator;
        }
        return super.handle(authValidator);
    }
}