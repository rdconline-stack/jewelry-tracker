<script setup lang="ts">
withDefaults(defineProps<{
    isGrid?: boolean;
    title?: string;
    icon?: string;
}>(), {
    isGrid: false,
    title: $t('selectMaterialToUse'),
    icon: 'mdi-database-arrow-left-outline'
});
const emits = defineEmits(['selected:id', 'selected:model']);
const dialog = ref(false);
const categoryMap = useState<any>('materialCategoryMap');
const selectedItem = ref<any>(null);
const items = useState<any[]>('materialInventories');
const filter = ref({
    netLevel: null
});
const levels = computed(() => {
    if(items.value){
        return new Set(items.value.map(item => item.netLevel));
    }
    return [];
})
const filterItems = computed(() => {
    let filters = (items.value || []);
    if(filter.value.netLevel) {
        filters = filters.filter(item => item.netLevel === filter.value.netLevel);
    }
    return filters;
});
const active = () => {
    dialog.value = true
}

const updateSelected = (item: any) => {
    selectedItem.value = item;
}
const activeClass = (idCompare: number) => {
    if (selectedItem.value) {
        return selectedItem.value.id === idCompare
    }
    return false
}

const updateEmit = () => {
    emits('selected:id', selectedItem.value.id)
    emits('selected:model', selectedItem.value)
    dialog.value = false;
}

</script>

<template>
    <slot
        :active="active"
    />
    <v-dialog
        v-model="dialog"
        persistent
        width="auto"
    >
        <v-card width="430">
            <v-card-title
                class="text-body-2 font-weight-bold d-flex align-center ga-2 pa-2"
            >
                <v-icon :icon="icon"></v-icon>
                {{ title }}
            </v-card-title>
            <v-divider></v-divider>
            <v-sheet>
                <v-btn-toggle
                    color="secondary"
                    density="compact"
                    v-model="filter.netLevel"
                    mandatory
                >
                    <v-btn
                        v-for="level in levels"
                        :value="level"
                    >{{level}}%</v-btn>
                </v-btn-toggle>
            </v-sheet>
            <v-divider></v-divider>
            <v-card-text class="pa-0">
                <v-list
                    height="450"
                    class="pa-0 overflow-y-auto"
                    v-if="!isGrid"
                    mandatory
                    lines="two"
                    color="primary"
                    @update:selected="value => {
                        selectedItem = value[0]
                    }"
                >
                    <v-list-item
                        v-for="item in filterItems"
                        :key="item.id"
                        :value="item"
                        class="border-b"
                    >

                        <template #default="{isSelected}">
                            <div class="d-flex justify-space-between align-center">
                                <UtilImage :src="categoryMap[item.categoryId].avatarUrl" :size="64"/>
                                <v-sheet width="200">
                                    <strong>{{ item.title }}</strong>
                                    <div class="text-caption">{{ categoryMap[item.categoryId].title }}
                                        <UtilMaterialView :code="item.materialCode" :level="item.netLevel"/>
                                    </div>
                                </v-sheet>
                                <v-sheet width="100" class="font-weight-bold text-indigo">{{ item.quantity }}</v-sheet>
                                <div class="text-right">
                                    <v-icon
                                        :icon="isSelected ? 'mdi-check-circle-outline':'mdi-checkbox-blank-circle-outline'"
                                    />
                                </div>
                            </div>
                        </template>
                    </v-list-item>
                </v-list>
                <v-sheet v-if="isGrid" height="450" class="overflow-y-auto">
                    <v-row  dense class="pa-1 ma-0">
                        <v-col
                            v-for="item in filterItems"
                            :key="item.id"
                            cols="4"
                            class="pa-1"
                        >
                            <v-card
                                :class="activeClass(item.id) ?'font-weight-bold text-indigo bg-indigo-lighten-5': ''"
                                class="pa-1 d-flex flex-column ga-1 text-body-2"
                                border
                                elevation="0"
                                min-height="100"
                                @click="updateSelected(item)"
                            >
                                <div class="d-flex flex-row justify-space-between">
                                    <div>{{ item.title }}</div>
                                    <v-icon
                                        :icon="activeClass(item.id) ? 'mdi-check-circle-outline':'mdi-checkbox-blank-circle-outline'"
                                    />
                                </div>
                                <strong>{{ categoryMap[item.categoryId].title }}</strong>
                                <v-spacer></v-spacer>
                                <div class="d-flex align-center">
                                    <div>{{ item.quantity }}</div>
                                    <v-spacer></v-spacer>
                                    <UtilMaterialView
                                        size="small"
                                        class="text-right"
                                        :code="item.materialCode"
                                        :level="item.netLevel"
                                    />
                                </div>
                            </v-card>
                        </v-col>
                    </v-row>
                </v-sheet>
            </v-card-text>
            <v-divider></v-divider>
            <v-card-actions>
                <v-btn
                    variant="text"
                    :text="$t('close')"
                    @click="dialog = false"
                ></v-btn>
                <v-spacer></v-spacer>
                <v-btn
                    variant="elevated"
                    :text="$t('pick')"
                    elevation="5"
                    color="primary"
                    append-icon="mdi-select-drag"
                    :disabled="!selectedItem"
                    @click="updateEmit"
                ></v-btn>
            </v-card-actions>
        </v-card>
    </v-dialog>
</template>

<style scoped>

</style>