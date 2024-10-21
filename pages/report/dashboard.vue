<script
	setup
	lang="ts"
>

import {ReportDashboardElementHealth} from "#components";

const filter = ref<any>();
const route = useRoute();

const componentType = shallowRef(ReportDashboardElementHealth);
const eventAndProp = shallowRef({
	prop: {}
})

watch(
	() => route.query,
	query => {
		filter.value = query;
	}
)
</script>

<template>
	<div class="pa-1">
		
		<component
			:is="componentType"
			v-bind="eventAndProp.prop"
		/>
		<!--		<ReportDashboardJewelryUnfinished/>-->
	</div>
</template>

<style scoped>

</style>