export const underscoreCase = (str: any) => {
    return str.split(/(?=[A-Z])/).join('_').toLowerCase();
}
export const setRequestFormat = (request: any) => {
    const formatRequest = keysToLower(request);
    Object.keys(formatRequest).forEach(key => {
        const pageFields = ["page", "limit", "order_by", "order_dir"];
        if(pageFields.includes(key)){
            const rqKey = `pagination.${key}`;
            formatRequest[rqKey] = formatRequest[key];
        }
    });

    return formatRequest;
}
const isObject = function (obj: any) {
    return obj === Object(obj) && !Array.isArray(obj) && typeof obj !== 'function';
};
export const keysToLower = function (obj: any): any {
    if (isObject(obj)) {
        const n = {};

        Object.keys(obj)
            .forEach((k) => {
                // @ts-ignore
                n[underscoreCase(k)] = keysToLower(obj[k]);
            });

        return n;
    } else if (Array.isArray(obj)) {
        return obj.map((i) => {
            return keysToLower(i);
        });
    }

    return obj;
};
