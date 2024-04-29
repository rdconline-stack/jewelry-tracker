import requestAPI, {encryptAES} from "~/server/utils/api.request";
export default defineEventHandler(async (event: any) => {
    const res: any = await requestAPI(event, 'user/login', 'user', 'read');
    try{
        const data = {
            errorCode: res.errorCode,
            data: {
                userId: encryptAES(res.data.userId.toString()),
                loginToken: res.data.loginToken,
                expired: res.data.expired
            }
        };
        // setCookie(event, 'user_id', data.data.userId);
        // setCookie(event, 'token', data.data.loginToken);
        // setCookie(event, 'expired', data.data.expired);

        return data;
    }catch (e) {
        return res;
    }
});
