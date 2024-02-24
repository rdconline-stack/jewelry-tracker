export interface AuthenticationValidator{
    statusCode: string;
    cookies: any;
    userProfile: any;
    routeName: string | null;
    routeQuery: any;
    routeNavigate: string | undefined | null;
    isAbortNavigation: boolean;
}