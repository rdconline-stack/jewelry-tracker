export const useMenu = () => {
    const list = () => {
        return [
            {
                title: $t('entry'),
                icon: 'mdi-note-text-outline',
                link: '/entry'
            },
            {
                title: $t('entryDetail'),
                icon: 'mdi-tray-full',
                link: '/entry/detail'
            },
            {
                title: $t('material'),
                icon: 'mdi-gold',
                link: '/material/accounts'
            },
            {
                title: $t('jewelry'),
                icon: 'mdi-string-lights',
                link: '/jewelry'
            },
            {
                title: $t('report'),
                icon: 'mdi-chart-bar-stacked',
                link: '/report'
            },
            {
                title: 'Test-Lab',
                icon: 'mdi-hand-coin',
                link: '/test'
            },
            {
                title: $t('setting'),
                icon: 'mdi-cogs',
                link: '/setting'
            }
        ]
    }
    return {
        list
    }
}