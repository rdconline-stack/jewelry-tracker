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
        if (process.client) {
            const currentLocale = useState<any>('locale');
            if (currentLocale.value) {
                return currentLocale.value;
            }
            const locale = localStorage.getItem('locale');
            if (!locale) {
                setLocale(locales[0].value);
            } else {
                setLocale(locale);
            }
            currentLocale.value = currentLocale.value || locales[0];
            return currentLocale.value;
        }
        return locales[0];
    }
    const setLocale = (value: string) => {
        if (process.client && locales.some((l: any) => l.value === value)) {
            localStorage.setItem('locale', value);
            const currentLocale = useState('locale');
            currentLocale.value = locales.find(lc => lc.value === value);
        }
    }
    return {
        locales,
        getLocale,
        setLocale
    }
}
export const $t = (key: string): string => {
    const data: any = localeData;
    if (data && data[useLocale().getLocale().value]) {
        const messages = data[useLocale().getLocale().value];
        return messages[key] || key;
    }
    return key;
}