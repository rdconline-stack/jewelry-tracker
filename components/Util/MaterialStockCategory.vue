<script setup lang="ts">
withDefaults(defineProps<{
    title?: string,
    icon?: string,
    isGrid?: boolean;
}>(), {
    title: $t('pick') + $t('type'),
    icon: 'mdi-palette-swatch',
    isGrid: false
})
const materialList = useState<any[]>('materialCategory');
const emit = defineEmits(['selected:id']);
const dialog = ref<boolean>(false);
const response = ref<any>();
const selectedItem = ref<any>();
const activeDialog = () => dialog.value = true;
const selectedItems = (item: any) => {
    selectedItem.value = item
}
const emitItem = () => {
    response.value = selectedItem.value;
    emit('selected:id', selectedItem.value.id);
    dialog.value = false
}

</script>

<template>
    <slot
        :dialog="activeDialog"
        :response="response"></slot>
    <div>
        <v-dialog
            width="auto"
            v-model="dialog"
            persistent
            no-click-animation
        >
            <v-card width="400">
                <v-card-title class="text-body-1 font-weight-bold text-indigo d-flex align-center ga-2">
                    <v-icon :icon="icon"/>
                    <span>{{ title }}</span>
                </v-card-title>
                <v-divider></v-divider>
                <v-list
                    height="550"
                    class="pa-0"
                    color="indigo"
                    v-if="!isGrid"
                    @update:selected="value => {
                        selectedItem = value [0]
                    }"
                >
                    <v-list-item
                        v-for="item in materialList"
                        :key="item.id"
                        class="border-b text-body-2 font-weight-bold"
                        :value="item"
                    >
                        <template #prepend>
                            {{ item.title }}
                        </template>
                        <template #append>
                            <UtilImage
                                :border="false"
                                :src="item.avatarUrl"
                            />
                        </template>
                    </v-list-item>
                </v-list>
                <v-sheet
                    height="550"
                    class="pa-2 overflow-y-auto"
                >
                    <v-row dense class="pa-0">
                        <v-col
                            v-for="item in materialList"
                            :key="item.id"
                            cols="6"
                        >

                            <v-hover #="{isHovering, props}">
                                <v-card
                                    rounded
                                    height="120"
                                    class="pa-1"
                                    v-bind="props"
                                    :elevation="item.id === selectedItem?.id ? 5 : 0"
                                    :class="item.id === selectedItem?.id ? 'font-weight-bold' : 'opacity-80'"
                                    :border="!isHovering"
                                    :image="useImageUrl(item.avatarUrl, '', '')"
                                    @click="selectedItems(item)"
                                >
                                    <div>{{ item.title }}</div>
                                </v-card>
                            </v-hover>
                        </v-col>
                    </v-row>
                </v-sheet>
                <v-divider v-if="isGrid"></v-divider>
                <v-card-actions>
                    <v-btn
                        :text="$t('close')"
                        @click="dialog = false"
                    ></v-btn>
                    <v-spacer></v-spacer>
                    <v-btn
                        variant="flat"
                        :disabled="!selectedItem"
                        :text="$t('select')"
                        @click="emitItem"
                    ></v-btn>
                </v-card-actions>
            </v-card>
        </v-dialog>
    </div>
</template>

<style scoped>

</style>