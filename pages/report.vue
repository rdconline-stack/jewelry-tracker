<script
	setup
	lang="ts"
>
import {calculateDayFromNow} from "~/types/util";
import {useDateFormat} from "@vueuse/core";
import type {ReportState} from "~/types/report";
import {ReportDateCustom} from "#components";

const reports = ref<any[]>([
	{
		title: $t('dashboard'),
		icon: 'chart-box',
		value: 'report-dashboard',
		onClicked: () => {
			navigateTo({
				name: 'report-dashboard'
			})
		}
	},
	{
		title: $t('report') + $t('cast'),
		icon: 'fire',
		value: 'report-cast',
		onClicked: () => {
			
			navigateTo({
				name: 'report-cast'
			})
		}
	},
	{
		title: $t('report') + $t('jeweller'),
		icon: 'account-star',
		value: 'report-staff',
		onClicked: () => {
			
			navigateTo({
				name: 'report-staff'
			})
		}
	},
	// {
	// 	title: $t('entry'),
	// 	icon: 'clipboard-text-search-outline',
	// 	value: 'report-entry',
	// 	onClicked: () => {
	// 		navigateTo({
	// 			name: 'report-entry'
	// 		})
	// 	}
	// },
	// {
	// 	title: $t('jewelry'),
	// 	icon: 'sitemap',
	// 	value: 'report-jewelry',
	// 	onClicked: () => {
	// 		navigateTo({
	// 			name: 'report-jewelry'
	// 		})
	// 	}
	// },
	{
		title: $t('detail') + $t('action') + $t('jeweller'),
		icon: 'all-inclusive',
		value: 'report-entry-detail',
		onClicked: () => {
			navigateTo({
				name: 'report-entry-detail'
			})
		}
	},
	{
		title: $t('loss'),
		icon: 'star-settings-outline',
		color: 'red',
		value: 'report-loss',
		onClicked: () => {
			navigateTo({
				name: 'report-loss'
			})
		}
	}
]);

const {currentRoute} = useRouter()
const {query} = useRoute()


const dialog = ref(false);

const typeComponent = shallowRef();

const dynamicPropsAndEvents = shallowRef<any>({
	props: {},
	events: {}
});

const date = ref<number>(7);
const isCustomDate = ref<boolean>(false);
const selectedState = ref();

const filter = ref<any>({
	startDate: query.startDate,
	endDate: query.endDate
})

const onFilter = () => {
	useRouter().push({
		query: removeBlankObj(filter.value)
	})
}

watch(() => currentRoute.value.name, () => {
	selectedState.value = currentRoute.value.name;
	onFilter();
})
const dates = [
	{
		daysBackward: 0,
		title: $t('custom')
	},
	{
		daysBackward: 7,
		title: $t('day')
	},
	{
		daysBackward: 15,
		title: $t('day')
	},
	{
		daysBackward: 30,
		title: $t('day')
	},
	{
		daysBackward: 90,
		title: $t('day')
	},
];

const customDate = () => {
	typeComponent.value = ReportDateCustom;
	dynamicPropsAndEvents.value = {
		events: {
			close: (event: any) => {
				if (event) {
					isCustomDate.value = true
					filter.value.startDate = useDateFormat(event.start, 'YYYY-MM-DD').value;
					filter.value.endDate = useDateFormat(event.end, 'YYYY-MM-DD').value;
					onFilter()
				}
				dialog.value = false;
			}
		}
	}
	dialog.value = true
}

const updateDateRange = (days: number) => {
	if (days < 0) {
		return;
	}
	switch (days) {
		case 0: {
			break;
		}
		default: {
			isCustomDate.value = false;
			filter.value.startDate = useDateFormat(calculateDayFromNow(-1 * days), 'YYYY-MM-DD').value;
			filter.value.endDate = useDateFormat(new Date(), 'YYYY-MM-DD').value;
			onFilter()
		}
	}
}


onMounted(() => {
	updateDateRange(date.value);
	useEntryCategory().list();
	useMaterial().list();
	useStaff().positionList();
	useStaff().list();
	useJewelry().categories();
	const route = useRoute().name;
	if (route !== 'report') {
		selectedState.value = <ReportState>route;
	} else {
		selectedState.value = reports.value[0].value;
		navigateTo({
			name: selectedState.value
		})
	}
})
</script>
<template>
	<div>
		<v-sheet
			height="75"
			class="pa-2 bg-indigo-lighten-5 "
		>
			<v-btn-toggle
				color="success font-weight-bold "
				class="h-100 text-body-1"
				variant="tonal"
				border
				mandatory
				divided
				v-model="selectedState"
			>
				<v-btn
					v-for="report in reports"
					variant="text"
					class="text-capitalize  bg-white"
					:append-icon="`mdi-${report.icon}`"
					:value="report.value"
					@click="report?.onClicked"
				>
					{{ report.title }}
				</v-btn>
			</v-btn-toggle>
		</v-sheet>
		<div
			v-if="selectedState !== 'report-dashboard'"
			class="d-flex flex-row align-center justify-space-between pa-2"
		>
			<v-btn-toggle
				v-model="date"
				color="deep-orange font-weight-bold"
				rounded="3"
				divided
				group
				border
				mandatory
				@update:model-value="updateDateRange"
			>
				<template v-for="d in dates">
					<v-btn
						prepend-icon="mdi-calendar-star"
						:value="0"
						@click="customDate"
						v-if="d.daysBackward == 0"
					>
						{{
							!isCustomDate ? $t('custom') : useDateFormat(filter.startDate, 'DD/MM/YY').value + '-' + useDateFormat(filter.endDate, 'DD/MM/YY').value
						}}
					</v-btn>
					<v-btn
						v-else
						:value="d.daysBackward"
					>
						{{ d.daysBackward }} {{ d.title }}
					</v-btn>
				</template>
			</v-btn-toggle>
			<v-spacer/>
			<div id="report-cast"></div>
			<div id="report-staff"></div>
			<div id="report-detail"></div>
			<div id="report-loss"></div>
		</div>
	</div>
	<v-divider/>
	<v-sheet
		class="overflow-y-auto"
		:height="$vuetify.display.height - (selectedState === 'report-dashboard' ? 124 : 188)"
	>
		<NuxtPage/>
	</v-sheet>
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
</template>
<style scoped>

</style>