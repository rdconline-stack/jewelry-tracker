<script setup lang="ts">

const filter = ref<any>({
    type: null,
    start: null,
    end: null,
    staffId: null,
    entryCategoryId: null
});
provide('filter', filter);
const selectType = ref<string>();
const onFilter = () => {
    selectType.value = filter.value.type;
}
const routes = [
	{
		title: $t('byStaff'),
		path: '/staff',
	},
	{
		title: $t('byEntry'),
		path: '/entry',
	},
]
</script>

<template>
    <div class="d-flex flex-row">
        <v-sheet
            class="py-2"
            width="400"
            :height="$vuetify.display.height - 48"
        >
            <ReportFilter
                @filter="onFilter"
            />
        </v-sheet>
        <div
            class="flex-fill bg-indigo-lighten-5"
        >
	        <NuxtPage />
<!--            <ReportTableLossByStaff-->
<!--                v-if="selectType === 'EMPLOYEE'"-->
<!--            />-->
<!--            <ReportTableLossInEntry-->
<!--                v-if="selectType === 'ENTRY'"-->
<!--            />-->
        </div>
    </div>
</template>

<style scoped>

</style>