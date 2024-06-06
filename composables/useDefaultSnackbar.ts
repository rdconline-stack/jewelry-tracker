export const useDefaultSnackbar = () => {
    const defaultSnackbar = useState<{
        errorCode: string,
        message: string,
        messageData: '',
        show: false,
        type: "error" | "success" | "warning" | "info" | undefined ,
        timeout: number
    }>('default-snackbar');
    if (!defaultSnackbar.value) {
        defaultSnackbar.value = {
            errorCode: '200',
            message: '',
            messageData: '',
            show: false,
            type: 'info',
            timeout: 2000
        };
    }
    return defaultSnackbar;
}
