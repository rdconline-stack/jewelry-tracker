<script setup lang="ts">
import {useTimeAgo} from "@vueuse/core";

const props = defineProps<{
    item: any
}>();
const emit = defineEmits(['close'])
const notes = ref<any[]>([]);
const loading = ref(false);
const headers = [
    {
        key: 'index',
        title: 'Nº'
    },
    {
        key: 'title',
        title: $t('title'),
        value: 'title'
    },
    {
        key: 'value',
        title: $t('currentValue'),
        value: (item: any) => {
            return {
                current: item.currentValue || {},
                previous: item.previousValue || {}
            }
        },
        sortable: false
    },
    {
        key: 'updatedAt',
        title: $t('updatedAt'),
        value: (item: any) => {
            return useTimeAgo(item.updatedAt)
        }
    },
    {
        key: 'updatedBy',
        title: $t('updatedBy'),
        value: 'createdByProfile',
    },

];
const actionNames = computed(() => {
    if (notes.value && notes.value.length) {
        return Array.from(new Set(notes.value.map((note: any) => note.actionName)));
    }
    return [];
})
const filterAction = ref();
const filterNotes = computed(() => {
    let list = notes.value || [];
    if (filterAction.value) {
        return list.filter((item: any) => item.actionName === filterAction.value);
    }
    return list;
});
onMounted(async () => {
    loading.value = true;
    notes.value = await useEntry().entryNotes({entryId: props.item?.id});
    loading.value = false;
})
</script>

<template>
    <v-card
            width="1100"
    >
        <v-card-title class="text-body-2 d-flex align-center">
            <span>{{ $t('note') + ' ' + $t('entry') }} <b>{{ item.entryNumber }}</b></span>
            <v-spacer></v-spacer>
            <v-sheet width="300">
                <v-select
                        :items="actionNames"
                        variant="outlined"
                        density="compact"
                        hide-details
                        :label="$t('actions')"
                        clearable
                        v-model="filterAction"
                />
            </v-sheet>
        </v-card-title>
        <v-divider></v-divider>
        <v-card-text class="pa-0">
            <v-data-table-virtual
                    :headers="headers"
                    :items="filterNotes"
                    :loading="loading"
                    fixed-header
                    height="500"
                    hover
            >
                <template #item.index="{index}">
                    {{ index + 1 }}
                </template>

                <template #item.value="{value, index}">
                    <v-table>
                        <tbody>
                        <template
                                v-for="(val, key) in value.current"
                        >
                            <tr
                                    :key="`kp${key}${index}`"
                                    v-if="val"
                            >

                                <td>
                                    <b>{{ key.toString().includes('Url') ? $t('photo') : $t(key.toString()) }}</b>
                                </td>
                                <td>
                                    <UtilPhotos
                                            v-if="key.toString().includes('Url')"
                                            :src="value.previous[key]"
                                    />
                                    <span v-else>
										{{ value.previous[key] ? value.previous[key] : '' }}
									</span>
                                </td>
                                <td>
                                    <UtilPhotos
                                            v-if="key.toString().includes('Url')"
                                            :src="val"
                                    />
                                    <span v-else>
										{{ val ? val : '' }}
									</span>
                                </td>
                            </tr>
                        </template>
                        </tbody>
                    </v-table>
                </template>
                <template #item.updatedBy="{value}">
                    <UtilUser
                            variant="elevated"
                            :first-name="value?.firstname || ''"
                            :last-name="value?.lastname || ''"
                            :avatar-url="value?.coverbackground || ''"
                    />
                </template>

            </v-data-table-virtual>
        </v-card-text>
        <v-divider></v-divider>
        <v-card-actions>
            <v-btn
                    variant="tonal"
                    :text="$t('close')"
                    color="error"
                    @click="emit('close', null)"
            ></v-btn>
            <v-spacer></v-spacer>
        </v-card-actions>
    </v-card>
</template>

<style scoped>

</style>