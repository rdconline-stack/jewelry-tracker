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
        changeEvent: Partial<{page: number, limit: number, sortBy: {key: string, order: string}}>,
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
    const serviceNote = async (serviceId: number, serviceType: string) => {
        return await useAuthFetch<any[]>('/api/service_note', {
            key: 'service_note',
            params: {
                serviceId: serviceId,
                serviceType: serviceType
            }
        });
    }
    return {
        handlePageChange,
        toUnderscoreCase,
        toCamel,
        percentage,
        getNet,
        numberFormat,
        serviceNote
    }
}
