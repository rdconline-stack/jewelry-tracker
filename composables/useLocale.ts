import localeData from '~/assets/json/locale.json';
export const useLocale = () => {
    const locales = [
        {
            title: 'ភាសាខ្មែរ',
            value: 'kh'
        },
        {
            title: 'English',
            value: 'en'
        },
    ];
    const getLocale = () => {
        if(process.client) {
            const locale = localStorage.getItem('locale');
            if(!locale) {
                setLocale(locales[0].value);
                return locales[0];
            }
            return locales.find(lc => lc.value === locale) || locales[0];
        }
        return locales[0];
    }
    const setLocale = (value: string) => {
        if(locales.some((l: any) => l.value === value)){
            localStorage.setItem('locale', value);
        }
    }
    return {
        locales,
        getLocale,
        setLocale
    }
}
export const $text = (key: string): string => {
    const data: any = localeData;
    if(data && data[useLocale().getLocale().value]) {
        const messages = data[useLocale().getLocale().value];
        return messages[key] || key;
    }
    return key;
}