
export const useDefaultSnackbar = () => {
    const defaultSnackbar: Ref<{errorCode: string, message: string, method: '', color: string}> = useState<any>('default-snackbar');
    if(!defaultSnackbar.value) {
        defaultSnackbar.value = {
            errorCode: '200',
            message: '',
            method: '',
            color: '',
        };
    }
    return defaultSnackbar;
}
