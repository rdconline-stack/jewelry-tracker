<script setup lang="ts">
import UtilSelectCustomer from '~/components/Util/SelectCustomer.vue'
import UtilCategoryJewelry from '~/components/Util/CategoryJewelry.vue'
import {useDebounceFn} from "@vueuse/core";
const emit = defineEmits(['filter'])
const filter = inject<any>('filter');
const types = useJewelry().types;
const dialog = ref(false);
const displayCategory = ref<string>();
const displayCustomer = ref<string>();
const componentType = shallowRef();
const propsAndEvents = shallowRef<any>({
    props: {},
    events: {}
});
const eventPickCustomer = (event: any) => {
    if (event) {
        displayCustomer.value = `${event.group}-${event.name}`;
        filter.value.customerGroup = event.group;
        filter.value.customerId = event.id;
    }
    dialog.value = false
}
const eventPickCategory = (event: any) => {
    if (event) {
        displayCategory.value = event.title
        filter.value.categoryId = event.id;
    }
    dialog.value = false
}
const openCustomer = () => {
    componentType.value = UtilSelectCustomer;
    propsAndEvents.value = {
        props: {
          title: $t('pick') + $t('customer')
        },
        events: {
            close: eventPickCustomer
        }
    }
    dialog.value = true;
}
const clearCustomer = () => {
    displayCustomer.value = '';
    filter.value.customerGroup = null;
    filter.value.customerId = null;
}
const clearCategory = () => {
    displayCategory.value = '';
    filter.value.categoryId = null;
}
const openCategory = () => {
    componentType.value = UtilCategoryJewelry;
    propsAndEvents.value = {
        events: {
            close: eventPickCategory
        }
    }
    dialog.value = true;
}
const onFilter = () => {
    filter.value.page = 1;
    emit('filter', filter.value);
    console.log(filter.value)
}
const throttleFilter = useDebounceFn(onFilter, 1000);
</script>

<template>
    <div class="d-flex flex-row ga-2">
        <v-sheet width="215">
            <v-select
                :label="$t('resource')"
                variant="outlined"
                density="comfortable"
                hide-details
                prepend-inner-icon="mdi-source-merge"
                clearable
                :items="types"
                v-model="filter.isManufacturing"
            ></v-select>
        </v-sheet>
        <v-sheet width="230">
            <v-text-field
                :label="$t('type')"
                variant="outlined"
                density="comfortable"
                hide-details
                clearable
                prepend-inner-icon="mdi-shape-plus"
                v-model="displayCategory"
                class="text-caption"
                @click:clear="clearCategory"
            >
                <template #append-inner>
                    <v-btn
                        size="small"
                        variant="tonal"
                        icon="mdi-arrow-right-circle"
                        @click="openCategory"
                    ></v-btn>
                </template>
            </v-text-field>
        </v-sheet>
        <v-sheet width="200">
            <UtilMaterialAndNetLevel
                :label="$t('materialAndNetPick')"
                :show-weight="false"
                v-model:material-code="filter.materialCode"
                v-model:net-level="filter.netLevel"
            />
        </v-sheet>
        <v-sheet width="250">
            <v-text-field
                :label="$t('customer')"
                variant="outlined"
                density="comfortable"
                readonly
                hide-details
                clearable
                v-model="displayCustomer"
                @click:clear="clearCustomer"
            >
                <template #append>
                    <v-btn
                        size="small"
                        variant="tonal"
                        icon="mdi-account"
                        @click="openCustomer"
                    />
                </template>
            </v-text-field>
        </v-sheet>
        <v-sheet width="230">
            <v-text-field
                variant="outlined"
                :label="$t('search')"
                density="comfortable"
                clearable
                hide-details
                v-model="filter.search"
                @update:model-value="throttleFilter"
            ></v-text-field>
        </v-sheet>
        <v-btn
            variant="elevated"
            icon="mdi-magnify"
            @click="onFilter"
        ></v-btn>
    </div>
    <div>
        <v-dialog
            v-model="dialog"
            width="auto"
        >
            <component
                :is="componentType"
                v-bind="propsAndEvents.props"
                v-on="propsAndEvents.events"
            />

        </v-dialog>
    </div>
</template>

<style scoped>

</style>