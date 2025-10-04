export function needInputField(value: any) {
    return !!value || $t('needInput')
}

export function specificSignValid(value: any) {
    return /^[^@#$%^&*]*$/.test(value) || 'hasSpecificSign'
}

export function onlyDigitsInput(value: any) {
    return /^\d{8,12}$/.test(value) || 'Enter 8–12 digits only'
}

export function needFillNumber(value: any) {
    return !!(value != undefined && value != null && value !== '') || $t('needInput')
}

export const phoneRule = value =>
    value === null || value === '' || /^[0-9\- ]{9,30}$/.test(value) || 'Only digits, spaces, or dashes allowed';
export const cannotSmallerThan = (value: number, min: number = 0) => value >= min || $t('cannotSmallerThan') + min;
export const cannotBiggerThan = (value: number, max: number) => value >= max || $t('cannotBiggerThan') + max;
export const needBiggerThan = (inputValue: number, value: number) => inputValue > value || $t('needBiggerThan') + value