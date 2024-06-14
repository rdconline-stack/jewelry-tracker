<script setup lang="ts">

interface Prop {
    variant: 'single' | 'multi';
    excludeIds?: number[];
    filterRole?: string;
    label?: string;
    compact?: boolean;
    disabled?: boolean;
}

const prop = withDefaults(defineProps<Prop>(), {
    variant: 'single',
    label: ''
});
const emit = defineEmits(['selected', 'clear']);
const selectedStaffs = ref<any[]>([]);
const viewStaff = ref<string>('');
const dialog = ref(false);
const filter = ref<any>({
    search: null,
    group: null
});
if (prop.filterRole) {
    filter.value.group = prop.filterRole
}

const strategy = computed<string>(() => {
	if (prop.variant === 'single') {
		return 'single-leaf';
	} else if (prop.variant === 'multi') {
		return 'classic'
	}
	return ''
})
const onSelectList = (events: any) => {
    if (prop.variant === 'single') {
        selectedStaffs.value = events;
    }
    if (prop.variant === 'multi') {
        selectedStaffs.value = events;
    }
    return ''
}
const onClear = () => {
    viewStaff.value = '';
    selectedStaffs.value = [];
}
const onOpenDialog = () => {
    onClear();
    dialog.value = true;
}
const onCloseDialog = () => {
    onClear();
    dialog.value = false;
}
const onPickStaff = () => {
    if (prop.variant === 'single' && selectedStaffs.value[0]) {
        viewStaff.value = `${selectedStaffs.value[0].name}`;
        if (selectedStaffs.value[0]?.nickname) {
            viewStaff.value += `(${selectedStaffs.value[0]?.nickname})`;
        }
        emit('selected', selectedStaffs.value[0]?.id)
    }
    if (prop.variant === 'multi' && selectedStaffs.value) {
        viewStaff.value = selectedStaffs.value?.map(item => item.name).join(', ');
        emit('selected', selectedStaffs.value?.map(item => item.id));
    }
    dialog.value = false;
}
const disableRow = (id: number) => {
    if (prop.excludeIds) {
        return prop.excludeIds.includes(id);
    }
    return false;
}
const disableSelectedButton = computed(() => {
    return selectedStaffs.value && selectedStaffs.value?.length > 0;

});

onBeforeMount(() => {
    filter.value.group = prop.filterRole
})
</script>

<template>
    <div>
        <v-text-field
            variant="outlined"
            class="font-weight-bold"
            :density="compact ? 'compact' : 'comfortable'"
            :label="label"
            :title="viewStaff"
            :model-value="viewStaff"
            hide-details
            readonly
            clearable
            @click:clear="()=> {
                emit('clear');
                onClear();
            }"
        >
            <template v-slot:append>
                <v-btn
                    variant="text"
                    color="success"
                    icon="mdi-account-hard-hat"
                    :disabled="disableSelectedButton"
                    @click="onOpenDialog"
                ></v-btn>
            </template>
        </v-text-field>
        <v-dialog
            v-model="dialog"
            width="auto"
            persistent
        >
            <v-card width="450">
                <v-card-title class="text-body-2">
                    {{ label }}
                </v-card-title>
                <v-divider></v-divider>
                <div class="d-flex align-center pa-3 ga-2">
                    <v-sheet width="200">
                        <LogicStaffGroupList v-slot="{groupList}">
                            <v-select
                                variant="outlined"
                                density="comfortable"
                                :label="$t('groupStaff')"
                                :items="groupList"
                                item-value="code"
                                item-title="description"
                                clearable
                                hide-details
                                class="text-caption"
                                v-model="filter.group"
                            ></v-select>
                        </LogicStaffGroupList>
                    </v-sheet>
                    <v-text-field
                        variant="outlined"
                        density="comfortable"
                        :label="$t('search')"
                        hide-details
                        clearable
                        v-model="filter.search"
                    >
                    </v-text-field>
                </div>
                <v-card-text class="pa-0">
                    <LogicStaffList
                        :group="filter.group"
                        :search="filter.search"
                        #="{staffList}"
                    >
                        <v-list
                            :select-strategy="strategy"
                            @update:selected="onSelectList"
                        >
                            <v-virtual-scroll
                                height="450"
                                :items="staffList"
                            >
                                <template
                                    #default="{item}"
                                >
                                    <v-list-item
                                        color="indigo"
                                        :value="item"
                                        :disabled="disableRow(item.id)"
                                    >
                                        <template v-slot:title>
                                            <strong>
                                                {{ item.name }}
                                                <span v-if="item.nickname">({{ item.nickname }})</span>
                                            </strong>
                                        </template>
                                        <template v-slot:subtitle>
                                            {{ item.role }}
                                        </template>
                                        <template v-slot:append>
                                            <div class="pr-10">
                                                <slot name="info" :item="item"></slot>
                                            </div>
                                            <v-avatar size="50" :color="item.gender === 'M' ? 'blue':'red'">
                                                <UtilImage
                                                    v-if="item.avatarUrl"
                                                    :cover="true"
                                                    size="50"
                                                    :src="item.avatarUrl"
                                                ></UtilImage>
                                            </v-avatar>
                                            <!--                                            <span v-else>{{ item?.name[0] }}</span>-->
                                        </template>
                                    </v-list-item>
                                    <v-divider></v-divider>
                                </template>
                            </v-virtual-scroll>
                        </v-list>
                    </LogicStaffList>
                </v-card-text>
                <v-sheet height="57" border class="px-1" v-if="variant === 'multi'">
                    <v-chip-group
                        mandatory
						v-if="selectedStaffs && selectedStaffs.length > 0"
                    >
                        <v-chip
                            size="large"
                            class="font-weight-bold"
                            label
                            v-for="(selected, index) in selectedStaffs"
                            :text="selected.name"
                            :key="selected.id"
                            closable
                            @click:close="selectedStaffs.splice(index, 1)"
                        >
                        </v-chip>
                    </v-chip-group>
                </v-sheet>
                <v-divider></v-divider>
                <v-card-actions>
                    <v-btn
                        @click="onCloseDialog"
                        :text="$t('close')"
                    >
                    </v-btn>
                    <v-spacer></v-spacer>
                    <v-btn
                        variant="elevated"
                        elevation="5"
                        @click="onPickStaff"
                        :text="`${$t('select')}${variant==='multi' ? ' (x' + selectedStaffs.length + ')' : ''}`"
                    >
                    </v-btn>
                </v-card-actions>
            </v-card>
        </v-dialog>
    </div>
</template>

<style scoped>

</style>