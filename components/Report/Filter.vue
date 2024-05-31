<script setup lang="ts">
import type {ReportState} from "~/types/report";

const prop = defineProps<{
    state: ReportState,
    filterObject: any
}>()
const emit = defineEmits(['close']);
const entryCategories = ref<any[]>();
const holders = ref<any[]>();
const materialCodes = ref<any[]>();
const filter = ref<any>({
    search: null,
    createdBys: [],
    jewellerIds: [],
    entryCategoryIds: [],
    materialCode: null,
    minNetLevel: null,
    maxNetLevel: null,
});
const levels = ref([0, 100]);

//userLogic
const selectedUser = ref<any[]>()
const selectedUserView = ref<any[]>()
const updateSelectedUser = (event: any) => {
    selectedUser.value = event
}
const selectUserOnlyId = () => {
    filter.value.createdBys = selectedUser.value?.map(value => value.id);
    selectedUserView.value = selectedUser.value;
}
//select staff
const selectedStaff = (event: any) => {
    filter.value.jewellerIds = event
}
//submit filter
const onFilter = () => {
    filter.value.minNetLevel = levels.value[0]
    filter.value.maxNetLevel = levels.value[1]
    emit('close', toRaw(filter.value))
}
onMounted(async () => {
    entryCategories.value = (await useEntryCategory().list()).value;
    holders.value = (await useMaterial().listHolder()).value;
    materialCodes.value = (await useMaterial().list()).value;
    filter.value = Object.assign(filter.value, prop.filterObject);
    if (prop.filterObject.minNetLevel) {
        levels.value[0] = prop.filterObject.minNetLevel;
        levels.value[1] = prop.filterObject.maxNetLevel;
    }
    filter.value.createdBys = [];
    filter.value.jewellerIds = [];
})
</script>

<template>
    <v-card class="text-body-2" min-width="350" min-height="400" width="300">
        <v-card-title class="text-body-2 font-weight-bold d-flex align-center ga-2 pa-3">
            <v-icon>mdi-filter</v-icon>
            <span>{{ $t('filter') }}</span>
        </v-card-title>
        <v-divider></v-divider>
        <v-card-text class="pa-3">
            <v-text-field
                placeholder="លេខបញ្ជី, គ្រឿង......"
                variant="outlined"
                :label="$t('search')"
                v-model="filter.search"
            />
            <v-select
                chips
                variant="outlined"
                multiple
                item-value="id"
                :items="entryCategories"
                :label="$t('entry') + $t('type')"
                v-model="filter.entryCategoryIds"
                clearable
            />
            <v-select
                variant="outlined"
                :label="$t('material')"
                :items="materialCodes"
                item-value="code"
                item-title="name"
                clearable
                v-model="filter.materialCode"
            ></v-select>
            <div class="pt-4 d-flex flex-row ga-3">
                <div>{{ $t('netLevel') }}:</div>
                <v-range-slider
                    :step="5"
                    thumb-label="always"
                    v-model="levels"
                ></v-range-slider>
            </div>
            <div>{{ $t('pick') + ' ' + $t('createdBy') }}:</div>
            <div>
                <v-dialog
                    no-click-animation
                    width="400"
                    persistent
                >
                    <template #activator="{props}">
                        <div class="d-flex flex-row ga-4">
                            <v-responsive class="overflow-y-auto flex-fill border pa-1 rounded" max-height="280">
                                <v-chip-group column class="pa-0">
                                    <v-chip
                                        label
                                        class="font-weight-bold"
                                        variant="tonal"
                                        v-for="selected in selectedUserView"
                                        :key="selected"
                                        :text="selected.profile.firstname + ' ' + selected.profile.lastname"
                                    ></v-chip>
                                </v-chip-group>
                            </v-responsive>
                            <v-btn icon="mdi-account-star" v-bind="props"></v-btn>
                        </div>
                    </template>
                    <template #default="{isActive}">
                        <v-card>
                            <v-card-title class="text-body-2 font-weight-bold">
                                {{ $t('pick') + ' ' + $t('createdBy') }}
                            </v-card-title>
                            <LogicUser #="{users}">
                                <v-list
                                    density="default"
                                    border
                                    select-strategy="classic"
                                    class="py-0 overflow-y-auto"
                                    height="400"
                                    return-object
                                    @update:selected="updateSelectedUser"
                                >
                                    <v-list-item
                                        class="border-b"
                                        v-for="user in users"
                                        :key="user.id"
                                        :title="user.profile.firstname + ' ' + user.profile.lastname"
                                        :subtitle="user.username"
                                        :value="user"
                                        :append-avatar="user.profile.coverbackground"
                                        color="indigo"
                                    >
                                    </v-list-item>
                                </v-list>
                            </LogicUser>
                            <v-card-actions>
                                <v-btn
                                    :text="$t('close')"
                                    @click="isActive.value = false"
                                ></v-btn>
                                <v-spacer></v-spacer>
                                <v-btn
                                    variant="flat"
                                    color="primary"
                                    :disabled="!selectedUser || selectedUser.length === 0"
                                    :text="$t('select')"
                                    @click="() => {
                                        selectUserOnlyId()
                                        isActive.value = false
                                    }"
                                ></v-btn>
                            </v-card-actions>
                        </v-card>
                    </template>
                </v-dialog>
            </div>
            <div class="pt-3">
                <UtilPickStaff
                    variant="multi"
                    :label="$t('pick') + ' ' + $t('staff')"
                    @selected="selectedStaff"
                />
            </div>
        </v-card-text>
        <v-divider></v-divider>
        <v-card-actions>
            <v-btn
                @click="emit('close', null)"
                :text="$t('close')"
            >
            </v-btn>
            <v-spacer></v-spacer>
            <v-btn
                variant="elevated"
                color="primary"
                :text="$t('filter')"
                @click="onFilter"
            ></v-btn>
        </v-card-actions>
    </v-card>
</template>

<style scoped>

</style>