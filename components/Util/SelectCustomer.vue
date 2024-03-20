<script setup lang="ts">
import type {Header} from "~/types/type";

interface Props {
    width?: number
}

const props = defineProps<Props>();
const headers: Header[] = [
    {
        title: 'ក្រុម',
        key: 'group',
        sortable: true,
        align: 'start'
    },
    {
        title: 'អតិថិជន',
        key: 'name',
        sortable: false,
        align: 'end',
    },
]
const customerFetch = await useCustomer().list();
const groupFetch = await useCustomer().groupList();
const emit = defineEmits(['selected', 'clear'])
const selectedCustomer = ref<any[]>([]);
const selected = ref<any>(null);
const groupAndName = ref<string>('');
const filter = ref<any>({
    name: null,
    group: null
})
const onSelectCustomer = () => {
    if (Array.isArray(selectedCustomer.value) && selectedCustomer.value.length > 0) {
        selected.value = {...selectedCustomer.value[0]}
        groupAndName.value = selected.value.group + '-' + selected.value.name;
    }
    emit('selected', selectedCustomer);
}
const filteredCustomer = computed(() => {
    let customers = customerFetch.value || [];
    if (filter.value.group) {
        customers = customers.filter(c => c.group === filter.value.group);
    }
    if (filter.value.name) {
        customers = customers.filter(c => c.name.toString().toLowerCase().includes(filter.value.name.toString().trim().toLowerCase()));
    }
    return customers;
})

const onClearSelectCustomer = () => {
    selectedCustomer.value[0] = null;
    emit('clear');
}
</script>

<template>
    <v-sheet
        :width="width"
        min-width="200"
    >
        <v-dialog
            width="500"
            persistent
        >
            <template #activator="{props}">
                <v-text-field
                    variant="outlined"
                    density="comfortable"
                    label="ជ្រើសរើសអតិថិនជន"
                    reverse
                    readonly
                    clearable
                    v-model="groupAndName"
                    @click:clear="onClearSelectCustomer"
                >
                    <template #prepend>
                        <v-btn
                            variant="elevated"
                            color="success"
                            elevation="5"
                            icon="mdi-account"
                            v-bind="props"
                        >
                        </v-btn>
                    </template>
                </v-text-field>
            </template>
            <template #default="{isActive}">
                <v-card>
                    <v-card-title class="text-body-2 font-weight-bold">
                        <span>អតិថិជន</span>
                    </v-card-title>
                    <v-divider></v-divider>
                    <v-card-text class=pa-0>
                        <v-data-table-virtual
                            :headers="headers"
                            :items="filteredCustomer"
                            v-model="selectedCustomer"
                            select-strategy="single"
                            hover
                            height="500"
                            fixed-header
                            show-select
                            return-object
                            :filter-keys="['group', 'name']"
                        >
                            <template #top>
                                <div class="d-flex flex-row align-center justify-center ga-2 pa-2">
                                    <pre class="font-weight-bold text-indigo">{{ customerFetch.length }}</pre>
                                    <v-sheet width="200">
                                        <v-select
                                            variant="outlined"
                                            density="comfortable"
                                            label="ក្រុម"
                                            hide-details
                                            item-title="code"
                                            item-value="code"
                                            v-model="filter.group"
                                            :items="groupFetch"
                                        >
                                            <template #selection="{item}">
                                                <span :class="`text-${item.raw.color}`">{{ item.value }}</span>
                                            </template>
                                            <template #item="{item, props}">
                                                <v-list-item v-bind="props" :class="`text-${item.raw.color}`"/>
                                            </template>
                                        </v-select>
                                    </v-sheet>
                                    <v-sheet width="200">
                                        <v-text-field
                                            variant="outlined"
                                            v-model="filter.name"
                                            density="comfortable"
                                            label="អតិថិជន"
                                            hide-details
                                            @focusin="$event.target.select()"
                                        ></v-text-field>
                                    </v-sheet>
                                </div>
                                <v-divider></v-divider>
                            </template>
                        </v-data-table-virtual>
                    </v-card-text>
                    <v-divider></v-divider>
                    <v-card-actions>
                        <v-btn
                            variant="text"
                            text="close"
                            color="error"
                            @click="isActive.value = false"
                        ></v-btn>
                        <v-spacer></v-spacer>
                        <v-btn
                            variant="elevated"
                            text="ជ្រើសរើស"
                            color="success"
                            :disabled="selectedCustomer.length === 0"
                            append-icon="mdi-arrow-down"
                            @click="()=> {
                                isActive.value=false;
                                onSelectCustomer();
                            }"
                        ></v-btn>
                    </v-card-actions>
                </v-card>
            </template>
        </v-dialog>
    </v-sheet>
</template>

<style scoped>

</style>