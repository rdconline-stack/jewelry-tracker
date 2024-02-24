const camelCase = ( () => {
    const DEFAULT_REGEX = /[-_]+(.)?/g;
    // @ts-ignore
    const toUpper = (match, group1) => {
        return group1 ? group1.toUpperCase() : '';
    }
    // @ts-ignore
    return (str, delimiters) => {
        return str.replace(delimiters ? new RegExp('[' + delimiters + ']+(.)', 'g') : DEFAULT_REGEX, toUpper);
    };
})();

export const camelCaseObject = (obj: any) => {
    const camObj = {};
    Object.keys(obj).forEach(key => {
        // @ts-ignore
        const camKey = camelCase(key);
        // @ts-ignore
        camObj[camKey] = obj[key];
    });
    return camObj;
}
export const camelCaseArrayObject = (arr: any) => {
    if(!arr || !arr.length) return [];
    const camArr: any[] = [];
    arr.forEach((e: any) => {
        camArr.push(camelCaseObject(e));
    });
    return camArr;
}
const toCamel = (str: any) => {
    return str.replace(/([-_][a-z])/ig, ($1: any) => {
        return $1.toUpperCase()
            .replace('-', '')
            .replace('_', '');
    });
};

const isObject = function (obj: any) {
    return obj === Object(obj) && !Array.isArray(obj) && typeof obj !== 'function';
};
export const keysToCamel = function (obj: any): any {
    if (isObject(obj)) {
        const n = {};

        Object.keys(obj)
            .forEach((k) => {
                // @ts-ignore
                n[toCamel(k)] = keysToCamel(obj[k]);
            });

        return n;
    } else if (Array.isArray(obj)) {
        return obj.map((i) => {
            return keysToCamel(i);
        });
    }

    return obj;
};
