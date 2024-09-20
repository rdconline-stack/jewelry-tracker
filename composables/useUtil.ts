import {useToNumber} from "@vueuse/core";

export const useUtil = () => {
    const toUnderscoreCase = (str: any) => {
        return str.split(/(?=[A-Z])/).join('_').toLowerCase();
    }
    const toCamel = (str: any) => {
        return str.replace(/([-_][a-z])/ig, ($1: any) => {
            return $1.toUpperCase()
                .replace('-', '')
                .replace('_', '');
        });
    };
    const handlePageChange = (
        changeEvent: Partial<{ page: number, limit: number, sortBy: { key: string, order: string } }>,
        earlyFilter: any = {}
    ) => {
        return {
            page: changeEvent.page ? changeEvent.page : 1,
            limit: changeEvent.limit || earlyFilter.limit,
            orderBy: toUnderscoreCase(changeEvent.sortBy?.key || earlyFilter.orderBy || ''),
            orderDir: changeEvent.sortBy?.order || earlyFilter.orderDir
        }
    }
    const percentage = (value: number | undefined, fixed: number = 2, abs: boolean = false) => {
        const net = (value || 0) * 100;
        return `${(abs ? Math.abs(net) : net).toFixed(fixed)}%`;
    }
    const getNet = (partValue: number | undefined, mainValue: number | undefined) => {
        return (partValue || 0) / (mainValue || 1);
    }
    const numberFormat = (value: number) => {
        return useToNumber(value || 0).value.toLocaleString('en-US');
    }
    const numberFormatToFixed = (value: number, fixed: number = 2) => {
        return parseFloat(useToNumber(value || 0).value.toFixed(fixed)).toLocaleString('en-US');
    }
    const serviceNote = async (serviceId: number, serviceType: string) => {
        return await useAuthFetch<any[]>('/api/service_note', {
            key: 'service_note',
            params: {
                serviceId: serviceId,
                serviceType: serviceType
            }
        });
    }
    const calculateDuration = (startDate: Date, endDate: Date) => {
        const millisecondsPerSecond = 1000;
        const secondsPerMinute = 60;
        const minutesPerHour = 60;
        const hoursPerDay = 24;

        // Calculate the difference in milliseconds
        const differenceInMilliseconds = endDate.getTime() - startDate.getTime();

        // Convert the difference to days, hours, minutes, and seconds
        let remainingSeconds = differenceInMilliseconds / millisecondsPerSecond;
        const days = Math.floor(remainingSeconds / (hoursPerDay * minutesPerHour * secondsPerMinute));
        remainingSeconds -= days * hoursPerDay * minutesPerHour * secondsPerMinute;
        const hours = Math.floor(remainingSeconds / (minutesPerHour * secondsPerMinute));
        remainingSeconds -= hours * minutesPerHour * secondsPerMinute;
        const minutes = Math.floor(remainingSeconds / secondsPerMinute);
        const seconds = Math.floor(remainingSeconds - minutes * secondsPerMinute);
        const displayDate = ref<string>('');
        if (days > 0) {
            displayDate.value = `${days} ${$t('day')} ${hours} ${$t('hour')}`;
        } else if (hours > 0) {
            displayDate.value = `${hours} ${$t('hour')} ${minutes} ${$t('min')}`;
        } else if (minutes > 0) {
            displayDate.value = `${minutes} ${$t('min')}`;
        } else if (seconds > 0) {
            displayDate.value = 'Now';
        }
        return {days, hours, minutes, seconds, displayDate};
    }
    const testJson = (value: any) => {
        alert(JSON.stringify(value, null, 4));
    }


    return {
        handlePageChange,
        toUnderscoreCase,
        toCamel,
        percentage,
        getNet,
        numberFormat,
        serviceNote,
        calculateDuration,
        numberFormatToFixed,
        testJson,
        removeBlankObj
    }
}
