<script setup lang="ts">
withDefaults(defineProps<{
    isGrid: boolean;
    icon: string;
    title: string;
}>(), {
    isGrid: false,
    icon: '',
})
const emits = defineEmits(['selected:id', 'selected:holder'])
const dialog = ref(false);
const holders = useState<any[]>('holders');
const selectedHolder = ref<any>(null)
const activeClass = (idCompare: number) => {
    if (selectedHolder.value) {
        return selectedHolder.value.id === idCompare;
    }
    return false;
}
const active = () => {
    dialog.value = true;
}
const updateSelected = (event: any) => {
    selectedHolder.value = event;
}
const updateEmit = () => {
    emits('selected:id', selectedHolder.value.userId);
    emits('selected:holder', selectedHolder.value)
    dialog.value = false
}
</script>

<template>
    <slot
        :active="active"
    ></slot>
    <v-dialog
        v-model="dialog"
        width="450"
    >
        <v-card>
            <v-card-title class="text-body-2 d-flex ga-2 align-center font-weight-bold">
                <v-icon :icon="icon"/>
                <span>{{ title }}</span>
            </v-card-title>
            <v-divider></v-divider>
            <v-sheet v-if="isGrid" height="450" class="overflow-y-auto">
                <v-row dense class="pa-1 ma-0">
                    <v-col
                        cols="4"
                        class="pa-1"
                        v-for="holder in holders"
                        :key="holder.userId"
                    >
                        <v-card
                            :border="!activeClass(holder.id)"
                            :elevation="activeClass(holder.id) ? 3 : 0"
                            height="150"
                            class="text-body-2"
                            @click="updateSelected(holder)"
                        >
                            <v-card-text class="pa-0">
                                <v-img
                                    height="100"
                                    :aspect-ratio="1/2"
                                    cover
                                    :src="useImageUrl(holder.coverbackground, 100,100)"
                                ></v-img>
                            </v-card-text>
                            <v-card-actions>
                                <div>{{ holder.firstname }} {{ holder.lastname }}</div>
                                <v-spacer></v-spacer>
                                <v-icon
                                    :icon="activeClass(holder.id) ? 'mdi-check-circle' : 'mdi-checkbox-blank-circle-outline'"
                                    :color="activeClass(holder.id) ? 'indigo':''"
                                ></v-icon>
                            </v-card-actions>
                        </v-card>
                    </v-col>
                </v-row>
            </v-sheet>
            <v-list
                v-if="!isGrid"
                class="pa-0"
                height="500"
                color="indigo"
                @update:selected="value => {
                    selectedHolder = value[0]
                }"
            >
                <v-list-item
                    v-for="item in holders"
                    :key="item.id"
                    :value="item"
                    class="border-b font-weight-bold"
                >
                    <template #prepend>
                        {{ item.firstname }} {{ item.lastname }}
                    </template>
                    <template #append>
                        <v-avatar size="70">
                            <UtilImage
                                :dialog="false"
                                :aspect-ratio="1"
                                :src="item.coverbackground"
                            />
                        </v-avatar>
                    </template>
                </v-list-item>
            </v-list>
            <v-divider></v-divider>
            <v-card-actions>
                <v-btn
                    :text="$t('close')"
                    @click="dialog=false"
                />
                <v-spacer></v-spacer>
                <v-btn
                    :disabled="!selectedHolder"
                    variant="flat"
                    :text="$t('transferTo')"
                    :append-icon="icon"
                    @click="updateEmit"
                />
            </v-card-actions>
        </v-card>
    </v-dialog>
</template>

<style scoped>

</style>