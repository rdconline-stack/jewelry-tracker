export const useMenu = () => {
    const list = useState<any[]>('routeMenus', () => []);
    const update = () => {
        list.value = [
            {
                title: $t('print') + '&' + $t('wax'),
                icon: 'mdi-printer-3d',
                link: '/wax',
                notify: 'printingRequest',
                authCheck: 'view_check_print',
                devOnly: true
            },

            {
                title: $t('cast'),
                icon: 'mdi-fire',
                link: '/cast',
                notify: 'castingRequest',
                authCheck: 'view_check_casting',
                devOnly: false
            },
            {
                title: $t('entry'),
                notify: 'assemblyRequest',
                icon: 'mdi-note-text-outline',
                link: '/entry/list',
                authCheck: 'view_check_assembly',
                devOnly: false,
                children: [
                    {
                        title: $t('entryRecap'),
                        icon: 'mdi-poll',
                        link: '/entry-recap',
                        authCheck: 'view_check_assembly',
                        devOnly: false,
                    },
                    {
                        title: $t('entry'),
                        icon: 'mdi-note-text-outline',
                        link: '/entry/list',
                        authCheck: 'view_check_assembly',
                        devOnly: false,
                    },
                    {
                        title: $t('closeEntry'),
                        icon: 'mdi-check-decagram',
                        link: '/entries-close',
                        authCheck: 'view_check_assembly',
                        devOnly: true,
                    }
                ]
            },
            {
                title: $t('jewelry'),
                icon: 'mdi-string-lights',
                link: '/jewelry',
                authCheck: 'menu_pre_order_detail',
                devOnly: false,
                children: [
                    {
                        title: $t('jewelry'),
                        icon: 'mdi-string-lights',
                        link: '/jewelry',
                        authCheck: 'menu_pre_order_detail',
                        devOnly: false,
                    },
                    {
                        title: $t('availableComplementJewelry'),
                        icon: 'mdi-clipboard-clock-outline',
                        link: '/jewelry/complement',
                        authCheck: 'view_check_assembly',
                        notify: 'complement',
                    },
                    {
                        title: $t('gemReport'),
                        icon: 'mdi-ruler-square',
                        link: '/gem_report',
                        authCheck: 'menu_gem',
                        devOnly: true
                    },
                    {
                        title: $t('follow') + $t('jw'),
                        icon: 'mdi-finance',
                        link: '/follow',
                        authCheck: 'menu_pre_order_detail',
                        devOnly: false
                    },
                    {
                        title: $t('stock') + $t('jw'),
                        icon: 'mdi-sack',
                        link: '/jewelry/stock/currently',
                        authCheck: 'menu_pre_order_detail',
                        devOnly: true
                    },
                    {
                        title: $t('stone'),
                        icon: 'mdi-diamond-stone',
                        link: '/gem_stone',
                        authCheck: 'menu_pre_order_detail',
                        devOnly: true
                    },
                ]
            },
            {
                title: $t('inventory'),
                icon: 'mdi-storefront',
                link: '/inventory',
                devOnly: false,
                children: [
                    {
                        title: $t('material'),
                        icon: 'mdi-gold',
                        link: '/material/accounts',
                        devOnly: false
                    },
                    {
                        title: $t('inventory'),
                        icon: 'mdi-storefront',
                        link: '/inventory',
                        devOnly: true,
                    },
                    {
                        title: $t('POS'),
                        icon: 'mdi-ticket-percent-outline',
                        link: '/pos',
                        authCheck: 'menu_pointofsale',
                        devOnly: true
                    },
                ]
            },

            {
                title: $t('sellStone'),
                icon: 'mdi-point-of-sale',
                link: '/gem_pos',
                authCheck: 'gem_pos',
                devOnly: true,
                children: [
                    {
                        title: $t('sellStone'),
                        icon: 'mdi-point-of-sale',
                        link: '/gem_pos',
                        authCheck: 'gem_pos',
                        devOnly: true,
                    },
                    {
                        title: $t('invoiceManagement'),
                        icon: 'mdi-playlist-star',
                        link: '/invoice/list',
                        authCheck: 'invoice',
                        devOnly: true
                    }
                ]
            },
            {
                title: $t('report'),
                icon: 'mdi-chart-bar-stacked',
                link: '/report',
                authCheck: 'menu_reports',
            },

            {
                title: $t('configuration'),
                icon: 'mdi-cogs',
                authCheck: 'menu_setting',
                link: '/setting'
            }
        ].filter(m => {
            let valid = !(m.devOnly && useRuntimeConfig().public.ENV === 'prod');
            valid = valid && (!m.authCheck || (!!m.authCheck && useAuthCheck(m.authCheck || '')));
            return valid
        });
    }
    return {
        list,
        update
    }
}
