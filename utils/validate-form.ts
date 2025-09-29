export function needInputField(value: any) {
    return !!value || $t('needInput')
}

export function specificSignValid(value: any) {
    return /^[^@#$%^&*]*$/.test(value) || 'hasSpecificSign'
}

export function onlyDigitsInput(value: any) {
    return /^\d{8,12}$/.test(value) || 'Enter 8–12 digits only'
}

export const phoneRule = value =>
    value === null || value === '' || /^[0-9\- ]{9,30}$/.test(value) || 'Only digits, spaces, or dashes allowed'