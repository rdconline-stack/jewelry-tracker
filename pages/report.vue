<script setup lang="ts">
import ReportFilter from "../components/Report/Filter.vue";
import ReportDateCustom from "../components/Report/Date/Custom.vue";
import {calculateDayFromNow} from "~/types/util";
import {useDateFormat} from "@vueuse/core";
import type {ReportState} from "~/types/report";

const reports = ref<any[]>([
    {
        title: $t('dashboard'),
        icon: 'chart-box',
        value: 'dashboard',
        onClicked: () => {
            navigateTo({
                name: 'report-dashboard'
            })
        }
    },
    {
        title: $t('staff'),
        icon: 'account-star',
        value: 'staff',
        onClicked: () => {

            navigateTo({
                name: 'report-staff'
            })
        }
    },
    {
        title: $t('entry'),
        icon: 'clipboard-text-search-outline',
        value: 'entry',
        onClicked: () => {
            navigateTo({
                name: 'report-entry'
            })
        }
    },
    {
        title: $t('jewelry'),
        icon: 'sitemap',
        value: 'jewelry',
        onClicked: () => {
            navigateTo({
                name: 'report-jewelry'
            })
        }
    }
]);
const dialog = ref(false);
const date = ref<string>('aDay');
const isCustomDate = ref<boolean>(false);
const typeComponent = shallowRef();
const selectedState = ref<ReportState>();
const filter = ref<any>({
    startDate: Date(),
    endDate: Date(),
})
const dynamicPropsAndEvents = shallowRef<any>({
    props: {},
    events: {}
});
const updateDateRange = (event: any) => {
    switch (event) {
        case 'aDay':
            isCustomDate.value = false;
            filter.value.startDate = Date();
            break;
        case 'threeDay':
            isCustomDate.value = false;
            filter.value.startDate = calculateDayFromNow(-3);
            break;
        case 'week':
            isCustomDate.value = false;
            filter.value.startDate = calculateDayFromNow(-7);
            break;
        case 'month':
            isCustomDate.value = false;
            filter.value.startDate = calculateDayFromNow(-30);
            break;
        case 'custom':
            typeComponent.value = ReportDateCustom;
            dynamicPropsAndEvents.value = {
                events: {
                    close: (event: any) => {
                        if (event) {
                            isCustomDate.value = true
                            filter.value.startDate = event.start;
                            filter.value.endDate = event.end;
                        }
                        dialog.value = false;
                    }
                }
            }
            dialog.value = true
            break;
    }
}
const openDialog = () => {
    typeComponent.value = ReportFilter;
    dynamicPropsAndEvents.value = {
        props: {
            state: selectedState.value,
            filterObject: filter.value
        },
        events: {
            close: (event: any) => {
                if (event) {
                    filter.value = Object.assign(filter.value, event);
                }
                dialog.value = false
            }
        }
    }
    dialog.value = true
};
const clearFilter = () => {
    filter.value.search = null;
    filter.value.createdBys = [];
    filter.value.jewellerIds = [];
    filter.value.entryCategoryIds = [];
    filter.value.materialCode = null;
    filter.value.minNetLevel = null;
    filter.value.maxNetLevel = null;
}
</script>
<template>
    <div>
        <v-sheet height="75" class="pa-2 bg-green-lighten-5 ">
            <v-btn-toggle
                class="h-100"
                variant="elevated"
                v-model="selectedState"
                border
                mandatory
                divided
            >
                <v-btn
                    v-for="report in reports"
                    class="text-capitalize text-body-1"
                    :append-icon="`mdi-${report.icon}`"
                    :value="report.value"
                    @click="report?.onClicked"
                >
                    {{ report.title }}
                </v-btn>
            </v-btn-toggle>
        </v-sheet>
        <div class="d-flex flex-row align-center justify-space-between pa-2 flex-row-reverse">
            <v-btn-toggle
                v-model="date"
                color="deep-purple-accent-3"
                rounded="3"
                divided
                group
                border
                @update:model-value="updateDateRange"
            >
                <v-btn prepend-icon="mdi-calendar-star" value="custom">
                    {{
                        isCustomDate
                            ? useDateFormat(filter.startDate, 'DD/MM').value + '-' + useDateFormat(filter.endDate, 'DD/MM').value
                            : $t('custom')
                    }}
                </v-btn>
                <v-btn value="aDay">
                    {{ $t('day') }}
                </v-btn>
                <v-btn value="threeDay">
                    3 {{ $t('day') }}
                </v-btn>
                <v-btn value="week">
                    {{ $t('week') }}
                </v-btn>
                <v-btn value="month">
                    {{ $t('month') }}
                </v-btn>
            </v-btn-toggle>
            <div class="pl-1">
                <div class="d-flex ga-2" v-if="selectedState !== 'dashboard'">
                    <v-btn
                        color="primary"
                        variant="elevated"
                        class="font-weight-bold"
                        :text="$t('filter')"
                        prepend-icon="mdi-filter"
                        @click="openDialog"
                    ></v-btn>
                    <v-btn
                        variant="tonal"
                        color="error"
                        @click="clearFilter"
                        text="clear filter"
                    >
                    </v-btn>
                </div>

            </div>
        </div>
        <v-divider></v-divider>
        <v-sheet
            :height="$vuetify.display.height - 191"
            class="overflow-y-auto"
        >
            <NuxtPage
                :filter="filter"
            />
        </v-sheet>
    </div>
    <div>
        <v-dialog
            width="auto"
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