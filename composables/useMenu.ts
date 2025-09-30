export const useMenu = () => {
    const lists = useState<any[]>('routeMenus', () => [
        {
            title: $t('sample') + $t('invoice'),
            icon: 'mdi-receipt-text-edit-outline',
            link: '/sample_invoice',
            viewKey: 'sample_invoice',
            authCheck: 'view_check_print',
            devOnly: false,
            children: [
                {
                    title: $t('sale') + $t('jw'),
                    icon: 'mdi-ring',
                    link: '/sample_invoice',
                    viewKey: 'sample_invoice:list',
                    authCheck: 'view_check_print',
                    devOnly: false,
                },
                {
                    title: $t('sale') + $t('stone'),
                    icon: 'mdi-diamond-stone',
                    link: '/sample_invoice_stone',
                    viewKey: 'sample_invoice:list',
                    authCheck: 'view_check_print',
                    devOnly: false,
                },
                {
                    title: $t('table') + $t('invoice'),
                    icon: 'mdi-format-list-numbered',
                    link: '/sample_invoice_list',
                    viewKey: 'sample_invoice:list',
                    authCheck: 'view_check_print',
                    devOnly: false,
                }
            ]
        },
        {
            title: $t('order'),
            icon: 'mdi-order-bool-ascending',
            link: '/pre-order',
            viewKey: 'pre-order',
            devOnly: true,

        },
        {
            title: $t('print') + '&' + $t('wax'),
            icon: 'mdi-printer-3d',
            link: '/wax',
            notify: 'printingRequest',
            viewKey: 'wax',
            authCheck: 'view_check_print',
            devOnly: true
        },
        {
            title: $t('customer'),
            icon: 'mdi-face-agent',
            link: '/customer',
            viewKey: 'customer',
            devOnly: false
        },
        {
            title: $t('cast'),
            icon: 'mdi-fire',
            link: '/cast',
            viewKey: 'cast',
            notify: 'castingRequest',
            authCheck: 'view_check_casting',
            devOnly: false
        },
        {
            title: $t('incentive'),
            icon: 'mdi-percent-circle',
            link: '/incentive',
            viewKey: 'incentive',
            devOnly: false

        },
        {
            title: $t('followUp'),
            icon: 'mdi-resistor-nodes',
            viewKey: 'follow-up',
            devOnly: false,
            children: [
                {
                    title: $t('design'),
                    icon: 'mdi-progress-pencil',
                    link: '/follow-up/design',
                    viewKey: 'follow-up:design',
                    devOnly: false,
                },
                {
                    title: $t('jw') + $t('unfinished'),
                    icon: 'mdi-progress-tag',
                    link: '/follow-up/unfinished',
                    viewKey: 'follow-up:unfinished',
                    devOnly: false,
                },
            ]
        },
        {
            title: $t('entry'),
            notify: 'assemblyRequest',
            icon: 'mdi-note-text-outline',
            link: '/entry/list',
            viewKey: 'entry',
            authCheck: 'view_check_assembly',
            devOnly: false,
            children: [
                {
                    title: $t('entryRecap'),
                    icon: 'mdi-poll',
                    link: '/entry-recap',
                    viewKey: 'entry:recap',
                    authCheck: 'view_check_assembly',
                    devOnly: false,
                },
                {
                    title: $t('addOnMaterialJeweller'),
                    icon: 'mdi-gold',
                    link: '/material/accounts',
                    viewKey: 'inventory:material',
                    devOnly: false
                },
                {
                    title: $t('entry'),
                    icon: 'mdi-note-text-outline',
                    link: '/entry',
                    viewKey: 'entry:list',
                    authCheck: 'view_check_assembly',
                    devOnly: false,
                },
                {
                    title: $t('closeEntry'),
                    icon: 'mdi-check-decagram',
                    link: '/entries-close',
                    viewKey: 'entry:statement',
                    authCheck: 'view_check_assembly',
                    devOnly: false,
                },

            ]
        },
        {
            title: $t('jewelry'),
            icon: 'mdi-string-lights',
            link: '/jewelry',
            authCheck: 'menu_pre_order_detail',
            viewKey: 'jewelry',
            devOnly: false,
            children: [
                {
                    title: $t('jewelry'),
                    icon: 'mdi-string-lights',
                    link: '/jewelry',
                    viewKey: 'jewelry:table',
                    authCheck: 'menu_pre_order_detail',
                    devOnly: false,
                },
                {
                    title: $t('availableComplementJewelry'),
                    icon: 'mdi-clipboard-clock-outline',
                    link: '/jewelry/complement',
                    viewKey: 'jewelry:complement',
                    authCheck: 'view_check_assembly',
                    notify: 'complement',
                },
                {
                    title: $t('gemReport'),
                    icon: 'mdi-ruler-square',
                    link: '/gem_report',
                    viewKey: 'jewelry:gem',
                    authCheck: 'menu_gem',
                    devOnly: true
                },
                {
                    title: $t('follow') + $t('jw'),
                    icon: 'mdi-finance',
                    link: '/follow',
                    viewKey: 'jewelry:follow',
                    authCheck: 'menu_pre_order_detail',
                    devOnly: false
                },
                {
                    title: $t('stock') + $t('jw'),
                    icon: 'mdi-sack',
                    link: '/jewelry/stock/currently',
                    viewKey: 'jewelry:stock',
                    authCheck: 'menu_pre_order_detail',
                    devOnly: true
                },
                {
                    title: $t('stone'),
                    icon: 'mdi-diamond-stone',
                    link: '/gem_stone',
                    viewKey: 'jewelry:stone',
                    authCheck: 'menu_pre_order_detail',
                    devOnly: true
                },
            ]
        },
        {
            title: $t('inventory'),
            icon: 'mdi-storefront',
            link: '/inventory',
            viewKey: 'inventory',
            devOnly: false,
            children: [
                {
                    title: $t('jewelry'),
                    icon: 'mdi-chevron-right-circle',
                    link: '/jw-stock',
                    viewKey: 'inventory:manufacturing',
                    devOnly: false,
                },
                {
                    title: $t('stone'),
                    icon: 'mdi-diamond',
                    link: '/inventory/stone',
                    viewKey: 'inventory:stone',
                    devOnly: false,
                },
                {
                    title: $t('inventory'),
                    icon: 'mdi-storefront',
                    link: '/inventory',
                    viewKey: 'inventory:table',
                    devOnly: true,
                },
                {
                    title: $t('POS'),
                    icon: 'mdi-ticket-percent-outline',
                    link: '/pos',
                    viewKey: 'inventory:pos',
                    authCheck: 'menu_pointofsale',
                    devOnly: true
                },
            ]
        },
        {
            title: $t('payment'),
            icon: 'mdi-cash-sync',
            link: '/payment',
            viewKey: 'menu_payment',
            devOnly: false,
            children: [
                {
                    title: $t('group') + $t('unpaid'),
                    icon: 'mdi-account-group-outline',
                    link: '/payment/group',
                    viewKey: 'menu_payment:group',
                    devOnly: false,
                },
            ]
        },

        {
            title: $t('sellStone'),
            icon: 'mdi-point-of-sale',
            link: '/gem_pos',
            viewKey: 'point_of_sale',
            authCheck: 'gem_pos',
            devOnly: true,
            children: [
                {
                    title: $t('sellStone'),
                    icon: 'mdi-point-of-sale',
                    link: '/gem_pos',
                    viewKey: 'point_of_sale:create_invoice',
                    authCheck: 'gem_pos',
                    devOnly: true,
                },
                {
                    title: $t('invoiceManagement'),
                    icon: 'mdi-playlist-star',
                    link: '/invoice/list',
                    viewKey: 'point_of_sale:invoice',
                    authCheck: 'invoice',
                    devOnly: true
                }
            ]
        },
        {
            title: $t('report'),
            icon: 'mdi-chart-bar-stacked',
            viewKey: 'report',
            link: '/report',
            authCheck: 'menu_reports',
        },

        {
            title: $t('configuration'),
            icon: 'mdi-cogs',
            viewKey: 'configuration',
            authCheck: 'menu_setting',
            link: '/setting'
        }
    ]);
    const childKeys = useState<any[]>('childKeys', () => []);
    const features = useState<any[]>('features', () => [])
    const checkKey = (key: string) => {
        if (features.value && features.value.length > 0) {
            return !!(features.value.find((item: any) => item.viewAuthKey === key));
        }
        return false
    }

    const update = async () => {
        const {data} = await $fetch('/api/user_profile_features');
        if (data) {
            features.value = data;
            childKeys.value = data.map((item: any) => item.viewAuthKey);
            const parentKeys = data.map((item: any) => item.parentKey || item.viewKey);
            lists.value = lists.value.filter((item: any) => parentKeys.includes(item.viewKey));
        }
        lists.value = lists.value.filter(m => {
            return !(m.devOnly && useRuntimeConfig().public.ENV === 'prod');
        })
        return lists
    }
    return {
        update,
        lists,
        features,
        checkKey,
    }
}
