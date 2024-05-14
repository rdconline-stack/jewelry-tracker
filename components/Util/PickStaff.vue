<script setup lang="ts">
interface Prop {
    variant: 'single' | 'multi';
    excludeIds?: number[];
    filterRole?: string;
    label?: string;
    compact?: boolean;
    disabled?: boolean;
}

const prop = defineProps<Prop>();
const emit = defineEmits(['selected', 'clear']);
const staffGroups = ref<any[]>([]);
const staffs = ref<any[]>([]);
const selectedStaff = ref<any>(null);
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
const filteredStaffs = computed(() => {
    let filtered = staffs.value;
    if (filter.value.group) {
        filtered = filtered.filter(fi => fi.groupCode === filter.value.group);
    }
    if (filter.value.search) {
        filtered = filtered
            .filter(fi => {
                return (fi.name + (fi.nickname ?? ''))
                    .toLowerCase()
                    .includes(filter.value.search.toLowerCase().toLocaleString().trim())
            });
    }
    return filtered;
});
const onSelectList = (events: any) => {
    if (prop.variant === 'single') {
        selectedStaff.value = events[0];
    }
    if (prop.variant === 'multi') {
        selectedStaffs.value = events;
    }
}

const onClear = () => {
    selectedStaff.value = null;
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
    if (prop.variant === 'single' && selectedStaff.value) {
        viewStaff.value = `${selectedStaff.value.name}`;
        if (selectedStaff.value.nickname) {
            viewStaff.value += `(${selectedStaff.value.nickname})`;
        }
        emit('selected', selectedStaff.value.id)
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
   switch(prop.variant){
       case 'single':{
           if (selectedStaff.value) {
               return true
           }
           break;
       }
       case "multi":{
           if(selectedStaffs.value && selectedStaffs.value?.length > 0){
               return true;
           }
           break;
       }
   }
});
onMounted(async () => {
    staffGroups.value = (await useStaff().groupList()).value;
    staffs.value = (await useStaff().list()).value;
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
            v-model="viewStaff"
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
                    icon="mdi-account-arrow-up"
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
                <v-card-title class="text-body-1">
                    {{ label || '?' }}
                </v-card-title>
                <v-divider></v-divider>
                <div class="d-flex align-center pa-3 ga-2">
                    <v-sheet width="200">
                        <v-select
                            variant="outlined"
                            density="comfortable"
                            :label="$t('groupStaff')"
                            :items="staffGroups"
                            item-value="code"
                            item-title="description"
                            clearable
                            hide-details
                            class="text-caption"
                            v-model="filter.group"
                        ></v-select>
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
                    <v-list
                        :select-strategy="variant === 'single' ? 'single-independent' : 'classic'"
                        @update:selected="onSelectList"
                    >
                        <v-virtual-scroll
                            height="450"
                            :items="filteredStaffs"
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
                </v-card-text>
                <v-sheet height="57" border class="px-1" v-if="variant === 'multi'">
                    <v-chip-group
                        mandatory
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
                        :text="$t('select')"
                    >
                    </v-btn>
                </v-card-actions>
            </v-card>
        </v-dialog>
    </div>
</template>

<style scoped>

</style>