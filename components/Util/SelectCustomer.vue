<script setup lang="ts">
defineProps<{
    title?: string;
}>();
const emit = defineEmits<{
	(e: 'close', item: any | null): void
}>()
const customerList = await useCustomer().list();
const groupList = await useCustomer().groupList();
const filter = ref<any>({
    group: null,
    search: null,
})
const filterComputed = computed(() => {
    let filtered = customerList.value;
    if (filter.value.group) {
        filtered = filtered.filter(c => c.group === filter.value.group);
    }
    if (filter.value.search) {
        filtered = filtered.filter(c => c.name.includes(filter.value.search));
    }
    return filtered;
})
const customerSelect = ref<any>({});
const selectCustomer = (event: any) => {
    customerSelect.value = event[0];
}
const onPickCustomer = () => {
    if (customerSelect.value) {
        emit('close', customerSelect.value);
    }
}
</script>
<template>
    <v-card width="500">
        <v-card-title class="d-flex align-center ga-2 text-body-1 font-weight-light">
            <v-icon>mdi-account-question</v-icon>
            <span>{{ title || '' }}</span>
        </v-card-title>
        <v-divider></v-divider>
        <v-card-text class="pa-0">
            <div class="pa-2 d-flex flex-row align-center ga-2">
                <v-sheet width="200">
                    <v-select
                        variant="outlined"
                        :label="$t('group')"
                        item-value="code"
                        item-title="code"
                        :items="groupList"
                        v-model="filter.group"
                        clearable
                        hide-details
                    ></v-select>
                </v-sheet>
                <v-text-field
                    variant="outlined"
                    :label="$t('search')"
                    hide-details
                    v-model="filter.search"
                    clearable
                ></v-text-field>
            </div>
            <v-divider></v-divider>
            <v-list
                select-strategy="single-independent"
                @update:selected="selectCustomer"
            >
                
                <v-virtual-scroll
                    :height="500"
                    :items="filterComputed"
                >
                    
                    <template #default="{item}">
                        <v-list-item
                            color="success"
                            lines="two"
                            :subtitle="item.phone"
                            :value="item"
                        >
	                        <template #title>
		                        <div><b>{{item.group}}</b>-{{item.name}}</div>
	                        </template>
                            <template #append="{isActive}">
                                <v-checkbox-btn :model-value="isActive"></v-checkbox-btn>
                            </template>
                        </v-list-item>
                        <v-divider></v-divider>
                    </template>
                
                
                </v-virtual-scroll>
            </v-list>
        </v-card-text>
        <v-divider></v-divider>
        <v-card-actions>
            <v-btn
                variant="tonal"
                :text="$t('close')"
                @click="emit('close', null)"
            ></v-btn>
            <v-spacer></v-spacer>
            <v-btn
                variant="elevated"
                elevation="5"
                color="success"
                :disabled="!customerSelect"
                :text="$t('pick')"
                @click="onPickCustomer"
            ></v-btn>
        </v-card-actions>
    </v-card>
</template>
<style scoped></style>