<script
	setup
	lang="ts"
>
import {useDateFormat} from "@vueuse/core";
import {FollowUpDialogList} from "#components";

const filter = ref<any>({
	isManufacturing: true,
	onlyMe: false,
})
const {data, status} = await useLazyAsyncData('unfinished-jw', () => useJewelry().unfinished(filter.value));
const orderDates = ref<string[]>([]);

const items = computed<any[]>(() => {
	let designItems: any[] = [];
	let responseRecords: any[] = data.value.records || [];
	let newItemsWithOrderDay: any[] = []
	responseRecords = responseRecords.filter(item => item.stage.toLowerCase() == 'designing');
	responseRecords.forEach(item => {
		newItemsWithOrderDay.push({
			...item,
			orderDate: useDateFormat(item.createdAt, 'YYYY-MM-DD').value,
		})
	})
	orderDates.value = [...new Set(newItemsWithOrderDay.map(item => item.orderDate))];
	if (orderDates.value && orderDates.value.length > 0) {
		orderDates.value.forEach((value) => {
			designItems.push({
				start: new Date(value),
				end: new Date(value),
				pending: newItemsWithOrderDay.filter(item => item.orderDate === value && item.stageStatus.toLowerCase() === 'pending').length,
				progress: newItemsWithOrderDay.filter(item => item.orderDate === value && item.stageStatus.toLowerCase() === 'in_progress').length,
				completed: newItemsWithOrderDay.filter(item => item.orderDate === value && item.stageStatus.toLowerCase() === 'completed').length,
				designs: newItemsWithOrderDay.filter(item => item.orderDate === value),
			})
		})
	}
	return designItems;
});

const today = ref([new Date()])

const updateFilter = (monthIndex: number, year: number) => {
	today.value[0] = new Date(year, monthIndex, 1)
}

const dialog = ref(false);
const component = shallowRef();
const eventAndProp = shallowRef({
	event: {},
	props: {}
});
const onItems = (designs: any) => {
	dialog.value = true;
	
	eventAndProp.value = {
		event: {
			close: () => {
				dialog.value = false;
			}
		},
		props: {
			items: designs,
		}
	}
	component.value = FollowUpDialogList;
}
</script>

<template>
	<div
		class="ma-auto"
		v-if="status === 'pending'"
	>
		<UtilLoading/>
	</div>
	<div v-else-if="status=='success'">
		<UtilPickableMonth
			size="medium"
			@selected:month="updateFilter"
			:designs="items"
		/>
		<v-divider class="mb-2"/>
		<v-sheet
			class="overflow-auto"
			:height="$vuetify.display.height - 130"
		>
			<v-calendar
				hide-header
				v-model="today"
				view-mode="month"
				:events="<any[]>items"
			>
				<template #event="{ event }">
					<FollowUpDesign
						@selected="onItems(event.designs)"
						:event
					/>
				</template>
			</v-calendar>
		</v-sheet>
	</div>
	<v-dialog
		v-model="dialog"
		persistent
		width="auto"
	>
		<component
			:is="component"
			v-bind="eventAndProp.props"
			v-on="eventAndProp.event"
		/>
	</v-dialog>
</template>

<style scoped>

</style>