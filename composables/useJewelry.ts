import type {PaginatedData} from "~/types/pagination";

export const useJewelry = () => {

    const currenStatus = () => {
        const map = useState<any>('CurrentStatusStage', () => {
            return {}
        })
        const statuses = [
            {
                title: 'statusProgress',
                icon: 'mdi-autorenew',
                value: 'IN_PROGRESS',
                color: 'indigo'
            },
            {
                title: 'statusPending',
                icon: 'mdi-clock-alert-outline',
                value: 'PENDING',
                color: 'blue-grey-accent-5'
            },
            {
                title: 'statusCompleted',
                icon: 'mdi-checkbox-marked-circle-outline',
                value: 'COMPLETED',
                color: 'success'
            },
            {
                title: 'statusCut',
                icon: 'mdi-content-cut',
                value: 'CUT',
                color: 'purple'
            },
            {
                title: 'statusBroken',
                icon: 'mdi-drag-variant',
                value: 'BROKEN',
                color: 'red'
            },
            {
                title: 'statusCanceled',
                icon: 'mdi-delete-variant',
                value: 'CANCELED',
                color: 'red-darken-2'
            },

        ];
        statuses.forEach(s => {
            map.value[s.value] = s
        })
        return statuses;
    }

    const stages = () => {
        const map = useState<any>('StageJewelryMap', () => {
            return {}
        })
        const stages = [
            {
                index: 1,
                title: 'designStage',
                icon: 'mdi-ruler-square-compass',
                value: 'DESIGNING',
                color: 'blue-darken-2',
                description: ''
            },
            {
                index: 2,
                title: 'printStage',
                icon: 'mdi-tray-full',
                value: 'PRINTING',
                color: 'green-darken-3',
                description: ''
            },
            {
                index: 3,
                title: 'waxStage',
                icon: 'mdi-printer-3d',
                value: 'WAX_PREPARING',
                color: 'blue-grey-darken-2',
                description: ''
            },
            {
                index: 4,
                title: 'castStage',
                icon: 'mdi-fire',
                value: 'CASTING',
                color: 'pink-darken-2',
                description: 'គិតពិគ្រឿងស្ថីតតម្លើងជ័រ ចាក់រួច កាត់'
            },
            {
                index: 5,
                title: 'assemblyStage',
                icon: 'mdi-account-hard-hat',
                value: 'ASSEMBLY',
                color: 'indigo-darken-1',
                description: 'នៅជាងប្រទាក់ សម្អាត ចិត ឫជួសជុល'
            },
            {
                index: 6,
                title: 'settingStage',
                icon: 'mdi-diamond-stone',
                value: 'SETTING',
                color: 'indigo-darken-1',
                description: 'នៅជាងដាំ'
            },
            {
                index: 7,
                title: 'finishingStage',
                icon: 'mdi-progress-helper',
                value: 'FINISHING',
                color: 'grey-darken-3',
                description: 'ប៉ូលា, ប៉ូលាអគ្គិសនី, ....'
            },
            {
                index: 8,
                title: 'finished',
                value: 'FINISHED',
                icon: 'mdi-checkbox-marked-outline',
                color: 'success',
                description: ''
            }
        ];
        stages.forEach(s => {
            map.value[s.value] = s
        })
        return stages.sort((a, b) => a.index - b.index);
    }
    const steps = () => {
        const steps = [
            {
                index: 1,
                title: 'order',
                value: 'order',
                icon: 'mdi-arrow-down-circle-outline'
            },
            {
                index: 2,
                title: 'design_progress',
                value: 'design_process',
                icon: 'mdi-ruler'
            },
            {
                index: 3,
                title: 'design_finish',
                value: 'design_finish',
                icon: 'mdi-ruler-square-compass'
            },
            {
                index: 4,
                title: 'print',
                value: 'print',
                icon: 'mdi-tray-full'
            },
            {
                index: 5,
                title: 'PRINTING',
                value: 'PRINTING',
                icon: 'mdi-tray-full'
            },
            {
                index: 6,
                title: 'cast',
                value: 'cast',
                icon: 'mdi-fire'
            },
            {
                index: 7,
                title: 'cast',
                value: 'CASTING',
                icon: 'mdi-fire'
            },

            {
                index: 8,
                title: 'ASSEMBLY',
                value: 'ASSEMBLY',
                icon: 'mdi-robot-industrial-outline'
            },
            {
                index: 9,
                title: 'FINISHING',
                value: 'FINISHING',
                icon: 'mdi-progress-wrench'
            },

            {
                index: 10,
                title: 'SETTING',
                value: 'SETTING',
                icon: 'mdi-diamond-stone'
            },
            {
                index: 11,
                title: 'finished',
                value: 'FINISHED',
                icon: 'mdi-checkbox-marked-outline'
            },
            {
                index: 12,
                title: 'finish',
                value: 'finish',
                icon: 'mdi-crown-circle'
            },
            {
                index: 13,
                title: 'broken',
                value: 'broken',
                icon: 'mdi-image-broken-variant'
            }
        ]
        let map: any = {}
        steps.forEach(s => {
            map[s.value] = s
        })
        return {listStep: steps, stepMap: map};
    }

    const types = [
        {value: false, title: 'គ្រឿងជួសជុល', icon: 'mdi-git', color: 'purple'},
        {value: true, title: 'គ្រឿងផលិត', icon: 'mdi-lan', color: 'indigo'}
    ];
    const listObtainableToCast = async (filter: any) => {
        return await useAuthFetch('/api/jewelry/available_for_casting', {key: 'availableForCasting', params: filter});
    };
    const unfinished = async (filter: any) => {
        return await useAuthFetch('/api/jewelry/unfinished', {key: 'unfinishedJewellery', params: filter});
    }
    const list = async (filter: any): Promise<PaginatedData<any>> => {
        // @ts-ignore
        return await useAuthFetch<PaginatedData<any>>('/api/jewelry_list', {
            params: filter
        });
    };
    const listGrade = async (forceFetch: boolean = false) => {
        const grades = useState<any[]>('jewelryGrades', () => {
            return []
        });
        const gradeMap = useState<any>('jewelryGradeMap', () => {
            return {}
        });
        const colors = [
            {
                value: 'A',
                color: 'accent'
            },
            {
                value: 'B',
                color: 'primary'
            },
            {
                value: 'C',
                color: 'blue-grey'
            },
            {
                value: 'D',
                color: 'grey'
            }
        ]
        if (forceFetch) {
            const data = await useAuthFetch<any[]>('/api/jewelry/grade/list');
            grades.value = (data || []).map((g: any) => {
                const firstChar = g.code[0] || '';
                const matched = colors.find(c => c.value === firstChar);
                const color = matched?.color || 'default';
                return {
                    color,
                    ...g
                }
            })
            grades.value.sort((a, b) => a.code.localeCompare(b.code));
            grades.value.forEach((g: any) => {
                gradeMap.value[g.code] = g
            })
        }
        return grades.value;
    };
    const getDetailById = async (filter: any): Promise<any> => {
        return await useAuthFetch('/api/jewelry/detail_by_id', {
            params: filter
        });
    };
    const cancel = async (body: any): Promise<any> => {
        // @ts-ignore
        return await useAuthFetch<any>('/api/jewelry/cancel', {
            method: 'PATCH',
            body
        });
    };
    const setProductionStatus = async (body: any): Promise<any> => {
        // @ts-ignore
        return await useAuthFetch<any>('/api/jewelry/set_production_status', {
            method: 'PUT',
            body
        });
    };
    const setSeller = async (body: any): Promise<any> => {
        return await useAuthFetch<any>('/api/sale/seller/set', {
            method: 'PUT',
            body
        });
    };
    const listSeller = async (): Promise<any> => {
        return await useAuthFetch<any>('/api/sale/seller/list', {
            method: 'GET',
        });
    };
    const categories = async (forceFetch: boolean = false) => {
        const categories = useState<any[]>('jewelryCategories', () => {
            return []
        });
        const parentCategories = useState<any[]>('parent-jewelry-categories', () => {
            return []
        });
        if (!categories.value || categories.value.length == 0 || forceFetch) {
            const data = await useAuthFetch<any[]>('/api/category', {key: 'jewelryCategories'});
            // @ts-ignore
            categories.value = (data || []).map(c => {
                return {
                    ...c,
                    title: `${c.code} - ${c.description}`
                }
            });
        }
        const categoryMap = useState<any>('jewelryCategoryMap', () => {
            return {}
        });
        parentCategories.value = categories.value.filter(c => c.parentId == null)
        categories.value.forEach(l => {
            categoryMap.value[l.id] = l;
            categoryMap.value[l.code] = l;
        })
        return categories.value;
    };
    const upsert = async (body: any) => {
        return await useAuthFetch<any>('/api/jewelry', {body, method: 'put'});
    };
    const upsertCategory = async (body: any) => {
        return await useAuthFetch<any>('/api/jewelry/category/upsert', {body, method: 'put'});
    };
    const updateAssemblyData = async (body: any) => {
        return await useAuthFetch<any>('/api/jewelry/assembly-data', {body, method: 'put'});
    };
    const historyById = async (id: number) => await useAuthFetch<any>('/api/jewelry/timeline', {
        params: {
            jewelryId: id
        }
    });

    const createPiece = async (body: any) => {
        return await useAuthFetch<any>('/api/jewelry/complement/create_piece', {body, method: 'put'});
    };

    const setBroken = async (body: any) => {
        return await useAuthFetch<any>('/api/jewelry/complement/create_whole', {body, method: 'put'});
    };

    const recover = async (body: any): Promise<any> => {
        return await useAuthFetch<any>('/api/jewelry/recover', {
            method: 'PATCH',
            body
        });
    };
    const listJewelryEntryStep = async <T>(filter: T): Promise<PaginatedData<T>> => {
        return await useAuthFetch<PaginatedData<T>>('/api/jewelry/step/entry/list', {
            params: filter
        });
    };

    const finished = async (filter: any) => {
        return await useAuthFetch('/api/jewelry/finished', {key: 'finished', params: filter});
    }

    return ({
        currenStatus,
        stages,
        steps,
        types,
        categories,
        categoryMap: useState<any[]>('jewelryCategories'),
        list,
        listGrade,
        listJewelryEntryStep,
        getDetailById,
        listObtainableToCast,
        unfinished,
        upsert,
        historyById,
        cancel,
        setProductionStatus,
        createPiece,
        setBroken,
        upsertCategory,
        recover,
        updateAssemblyData,
        setSeller,
        listSeller,
        finished
    });
}