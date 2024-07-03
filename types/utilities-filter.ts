export const statuesWax = [
    {
        icon: 'mdi-tree-outline',
        title: $t('setupWax'),
        value: 'setupWax',
        color: 'orange-darken-4'
    },
    {
        icon: 'mdi-fire',
        title: $t('casted'),
        value: 'casted',
        color: 'blue-grey-darken-4'
    },
    {
        icon: 'mdi-content-cut',
        title: $t('haveBeenCut'),
        value: 'cut',
        color: 'green-darken-1'
    },
    {
        icon: 'mdi-delete-outline',
        title: $t('deleted'),
        value: 'deleted',
        color: 'red-darken-1'
    }
];

export const entryStatuses = [
    {title: $t('all'), icon: '$menu', filter: {isFrozen: null, isFinished: null, isClosed: null, isClosable: null}},
    {title: $t('inProgress'), icon: '$loading', color: 'primary', filter: {isFrozen: null, isFinished: false, isClosed: false, isClosable: false}},
    {title: $t('isFrozen'), icon: 'mdi-snowflake', color: 'blue', filter: {isFrozen: true, isFinished: false, isClosed: false}},
    {title: $t('isClosable'), icon: '$ratingHalf', color: 'blue', filter: {isFrozen: null, isFinished: false, isClosed: false, isClosable: true}},
    {title: $t('isFinished'), icon: '$success', color: 'success', filter: {isFinished: true, isFrozen: null, isClosed: true}},
];