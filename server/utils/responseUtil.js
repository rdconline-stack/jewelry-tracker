const camelCase = (() => {
    const DEFAULT_REGEX = /[-_]+(.)?/g;
    // @ts-ignore
    const toUpper = (match, group1) => {
        return group1 ? group1.toUpperCase() : '';
    };
    // @ts-ignore
    return (str, delimiters) => {
        return str.replace(delimiters ? new RegExp('[' + delimiters + ']+(.)', 'g') : DEFAULT_REGEX, toUpper);
    };
})();
export const camelCaseObject = (obj) => {
    const camObj = {};
    Object.keys(obj).forEach(key => {
        // @ts-ignore
        const camKey = camelCase(key);
        // @ts-ignore
        camObj[camKey] = obj[key];
    });
    return camObj;
};
export const camelCaseArrayObject = (arr) => {
    if (!arr || !arr.length)
        return [];
    const camArr = [];
    arr.forEach((e) => {
        camArr.push(camelCaseObject(e));
    });
    return camArr;
};
const toCamel = (str) => {
    return str.replace(/([-_][a-z])/ig, ($1) => {
        return $1.toUpperCase()
            .replace('-', '')
            .replace('_', '');
    });
};
const isObject = function (obj) {
    return obj === Object(obj) && !Array.isArray(obj) && typeof obj !== 'function';
};
export const keysToCamel = function (obj) {
    if (isObject(obj)) {
        const n = {};
        Object.keys(obj)
            .forEach((k) => {
            // @ts-ignore
            n[toCamel(k)] = keysToCamel(obj[k]);
        });
        return n;
    }
    else if (Array.isArray(obj)) {
        return obj.map((i) => {
            return keysToCamel(i);
        });
    }
    return obj;
};
