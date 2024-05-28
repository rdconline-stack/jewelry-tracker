<script setup lang="ts">
import {calculateDayFromNow} from "~/types/util";
import ReportFilter from "../components/Report/Filter.vue";
import ReportDateCustom from "../components/Report/Date/Custom.vue";
const reports = ref<any[]>([
    {
        title: $t('report'),
        link: '/report/dashboard',
        icon: 'chart-box',
    },
    {
        title: $t('staff'),
        link: '/report/staff',
        icon: 'account-star',
    },
    {
        title: $t('entry'),
        link: '/report/entry',
        icon: 'clipboard-text-search-outline'
    },
    {
        title: $t('jewelry'),
        link: '/report/jewelry',
        icon: 'sitemap'
    }
]);
const dialog = ref(false);
const date = ref<string>('aDay');
const typeComponent = shallowRef();
const filter = ref<any>({
    dateStart: Date(),
    dateEnd: Date(),
})
const updateDateRange = (event: any) => {
    switch (event) {
        case 'aDay':
            filter.value.dateStart = Date();
            break;
        case 'threeDay':
            filter.value.dateStart = calculateDayFromNow(-3);
            break;
        case 'week':
            filter.value.dateStart = calculateDayFromNow(-7);
            break;
        case 'month':
            filter.value.dateStart = calculateDayFromNow(-30);
            break;
        case 'custom':
            typeComponent.value = ReportDateCustom;
            dynamicPropsAndEvents.value = {
                events: {
                    close: (event: any) => {
                        alert(event);
                        dialog.value = false
                    }
                }
            }
            dialog.value = true
            break;
    }
}
const dynamicPropsAndEvents = shallowRef<any>({
    props: {},
    events: {}
});
const openDialog = () => {
    typeComponent.value = ReportFilter;
    dynamicPropsAndEvents.value = {
        props: {
            name: 'Sarun'
        },
        events: {
            close: (event: any) => {
                alert(event);
                dialog.value = false
            }
        }
    }
    dialog.value = true
}

</script>
<template>
    <div>
        <div class="pa-2 bg-green-lighten-5 d-flex flex-row ga-2">
            <v-sheet
                rounded
                width="170"
                height="70"
                v-for="report in reports"
                :key="report"
            >
                <v-btn
                    block
                    class="h-100 text-body-1 font-weight-bold"
                    variant="text"
                    :append-icon="`mdi-${report.icon}`"
                    :to="report.link"
                >
                    {{ report.title }}
                </v-btn>
            </v-sheet>
        </div>
        <div class="d-flex flex-row align-center justify-space-between pa-1">
            <v-btn-toggle
                v-model="date"
                color="deep-purple-accent-3"
                rounded="3"
                divided
                group
                border
                @update:model-value="updateDateRange"
            >
                <v-btn value="month">
                    {{ $t('month') }}
                </v-btn>

                <v-btn value="week">
                    {{ $t('week') }}
                </v-btn>

                <v-btn value="threeDay">
                    3 {{ $t('day') }}
                </v-btn>

                <v-btn value="aDay">
                    {{ $t('day') }}
                </v-btn>
                <v-btn value="custom">
                    {{ $t('custom') }}
                </v-btn>
            </v-btn-toggle>
            <div v-if="filter.dateStart">
                <UtilDateView
                    class="text-caption"
                    format="DD/MM/YYYY hh:mm A"
                    :date="filter.dateStart"
                    :show-day="true"
                />
            </div>
            <div>
                <UtilDateView class="text-caption" :date="filter.dateEnd" format="DD/MM/YYYY hh:mm A" :show-day="true"/>
            </div>
            <div>
                <v-btn
                    color="success"
                    variant="tonal"
                    class="font-weight-bold"
                    :text="$t('filter')"
                    append-icon="mdi-filter"
                    @click="openDialog"
                ></v-btn>
            </div>
        </div>
        <v-divider></v-divider>
        <v-sheet
            :height="$vuetify.display.height - 191"
            class="overflow-y-auto"
        >
            <NuxtPage/>
        </v-sheet>
    </div>
    <div>
        <v-dialog
            width="500"
            v-model="dialog"
            no-click-animation
            persistent
        >
            <component
                :is="typeComponent"
                v-bind="dynamicPropsAndEvents.props"
                v-on="dynamicPropsAndEvents.events"
            ></component>
        </v-dialog>
    </div>
</template>
<style scoped>

</style>