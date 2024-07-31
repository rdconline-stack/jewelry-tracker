export const useMenu = () => {
    const list = () => [
        {
            title: $t('print') + '&' + $t('wax'),
            icon: 'mdi-printer-3d',
            link: '/wax',
            devOnly: true
        },
        {
            title: $t('cast'),
            icon: 'mdi-fire',
            link: '/cast',
            devOnly: false
        },
        {
            title: $t('entry'),
            icon: 'mdi-note-text-outline',
            link: '/entry',
            devOnly: false
        },
        {
            title: $t('availableComplementJewelry'),
            icon: 'mdi-clipboard-clock-outline',
            link: '/jewelry/complement',
            notify: 'complement',
        },
        {
            title: $t('material'),
            icon: 'mdi-gold',
            link: '/material/accounts',
            devOnly: false
        },
        {
            title: $t('jewelry'),
            icon: 'mdi-string-lights',
            link: '/jewelry',
            devOnly: false
        },
        {
            title: $t('inventory'),
            icon: 'mdi-storefront',
            link: '/inventory',
            devOnly: true
        },
        {
            title: $t('report'),
            icon: 'mdi-chart-bar-stacked',
            link: '/report',
            devOnly: true
        },
        // {
        //     title: 'Test-Lab',
        //     icon: 'mdi-hand-coin',
        //     link: '/test',
        //     devOnly: true
        // },
        {
            title: $t('setting'),
            icon: 'mdi-cogs',
            link: '/setting'
        }
    ].filter(m => !(m.devOnly && useRuntimeConfig().public.ENV === 'prod') );
    return {
        list
    }
}
