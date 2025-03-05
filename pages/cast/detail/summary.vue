<script
	setup
	lang="ts"
>
import {useDate} from "vuetify";
import {useDateFormat} from "@vueuse/core";
import {CastTableCastedInfoByDay} from "#components";

const accessKey = useMenu().checkKey('cast:check_daily')
const {back} = useRouter()
definePageMeta({
	keepalive: false,
	key: 'cast_monthly',
	
})
const today = ref([new Date()])

const {startOfMonth, endOfMonth} = useDate();

const filter = ref<any>({
	start_date: useDateFormat(startOfMonth(new Date()), 'YYYY-MM-DD').value,
	end_date: useDateFormat(endOfMonth(new Date()), 'YYYY-MM-DD').value,
})

const updateFilter = (monthIndex: number, year: number) => {
	today.value[0] = new Date(year, monthIndex, 1)
	filter.value.start_date = useDateFormat(startOfMonth(new Date(year, monthIndex, 1)), 'YYYY-MM-DD').value
	filter.value.end_date = useDateFormat(endOfMonth(new Date(year, monthIndex, 1)), 'YYYY-MM-DD').value
	refresh()
}
const {
	data,
	status,
	refresh
} = useLazyAsyncData('casted_monthly', async () => await useCast().listCastedMonthly(filter.value));
const eventsComputed = computed(() => {
	let events: any[] = [];
	if (status.value === 'success') {
		data.value.records.forEach((item: any) => {
			events.push({
				summary: {
					castedCount: item.totalEntryCount,
					jewelryCastedCount: item.totalJewelryCount,
					brokenCount: item.totalJewelryBroken,
					finishedCount: item.totalJewelryFinished,
				},
				start: new Date(item.castDate),
				end: new Date(item.castDate),
			});
		})
	}
	return events
})

const dialog = ref(false)
const componentType = shallowRef();
const propAndProp = shallowRef({
	event: {},
	prop: {}
})

const detail = (item: any) => {
	componentType.value = CastTableCastedInfoByDay;
	propAndProp.value = {
		prop: {item},
		event: {
			close: () => {
				dialog.value = false
			}
		}
	}
	dialog.value = true
}

onMounted(() => {
	if (!accessKey) {
		navigateTo('/')
	}
})

</script>

<template>
	<v-toolbar density="compact">
		<template #prepend>
			<v-btn
				@click="back"
				rounded
				color="primary"
				variant="tonal"
				prepend-icon="mdi-arrow-left-circle"
				class="font-weight-bold"
			>{{ $t('back') }}
			</v-btn>
		</template>
		<template #title>
			<h5>តារាងគ្រឿងចាក់ប្រចាំខែ</h5>
		</template>
	</v-toolbar>
	<UtilPickableMonth @selected:month="updateFilter"/>
	<v-sheet
		:height="$vuetify.display.height - 150"
		class="d-flex flex-column justify-center ga-2 align-center"
		v-if="status === 'pending'"
	>
		<v-progress-circular
			indeterminate
			color="primary"
		/>
		<div>Loading data!</div>
	</v-sheet>
	<v-sheet
		:height="$vuetify.display.height - 150"
		class="overflow-y-auto pa-1"
		v-if="status === 'success'"
	>
		<v-calendar
			hide-header
			v-model="today"
			view-mode="month"
			:events="eventsComputed"
		>
			<template #event="{ event , day}">
				<div
					class="pa-4 d-flex flex-row justify-space-between flex-row-reverse ga-2 align-center"
					:class="day.isToday ? 'bg-indigo-lighten-5' : ''"
				>
					<v-card
						class="pa-2 rounded"
						@click="detail(event)"
					>
						<CastActionProgressByDay
							:value="event.summary.finishedCount"
							:main="event.summary.jewelryCastedCount"
						/>
					</v-card>
					<div class="d-flex flex-column ga-1">
						<div
							class="text-body-2"
							v-for="e in Object.keys(event.summary)"
						>
							{{ $t(e) }}: <b>{{ event.summary[e] }}</b>
						</div>
					</div>
				</div>
			</template>
		</v-calendar>
	</v-sheet>
	<v-dialog
		persistent
		v-model="dialog"
		fullscreen
	>
		<component
			:is="componentType"
			v-on="propAndProp.event"
			v-bind="propAndProp.prop"
		/>
	</v-dialog>
</template>

<style scoped>

</style>