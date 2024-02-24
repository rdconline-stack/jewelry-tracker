import {AbstractAuthHandler} from "~/utils/auth/AbstractAuthHandler";
import type {AuthenticationValidator} from "~/utils/auth/AuthenticationValidator";

export class ProfileHandler extends AbstractAuthHandler {
    public async handle(authValidator: AuthenticationValidator): Promise<AuthenticationValidator> {
        console.log('profile hander', authValidator)
        const res = await $fetch('/api/userProfile', {
            headers: {
                customcookie: JSON.stringify(authValidator.cookies)
            }
        });
        if (res?.errorCode === '200') {
            const data = res.data;
            const profile = data.profile;
            const config = data.roleConfig || {};
            const views = [...(config.features || []).map((f:any) => f.id), ...(config.views || []).map((v: any) => v.id)];
            const openAuth = data.isGlobal;
            const authorized = true;
            const userProfile = {profile, config, views, openAuth, authorized};
            authValidator.statusCode = '200';
            authValidator.userProfile = userProfile;
            return authValidator;
        }
        return super.handle(authValidator);
    }
}