<script
	setup
	lang="ts"
>
type DateFilterType = {
	title: string,
	value: string,
	icon?: string,
}

const prop = defineProps({
	width: {
		type: Number,
	},
	title: {
		type: String,
		default: 'ជ្រើសរើសកាលបរិច្ឆេទ',
	},
	dateFilters: {
		type: Array<DateFilterType>,
		required: true,
		default: []
	}
})

const dialog = ref(false);


const start = defineModel<any | null>('startDate', {
	default: null
});
const end = defineModel<any>('endDate', {
	default: null
});

const fullDateRange = computed(() =>
	start.value && end.value
		? `${useDateFormat(start.value, 'DD/MM/YYYY').value} - ${useDateFormat(end.value, 'DD/MM/YYYY').value}`
		: '')
const emit = defineEmits<{
	(e: 'select', obj: any): void
}>();


const active = () => {
	dialog.value = true
}
const dateFilter = defineModel('dateFilter', {
	type: String,
	default: ''
})
const onPicked = (obj: DateFilterType) => {
	emit('select', {
		startDate: useDateFormat(start.value, 'YYYY-MM-DD').value,
		endDate: useDateFormat(end.value, 'YYYY-MM-DD').value,
		date_filter: obj.value,
	});
	dialog.value = false
}
const onClear = () => {
	emit('select', {
		startDate: null,
		endDate: null,
		date_filter: null,
	});
}
</script>

<template>
	<v-text-field
		:min-width="width || 'auto'"
		:label="title"
		:model-value="fullDateRange"
		hide-details
		clearable
		reverse
		readonly
		@click:clear="onClear"
	>
		<template #prepend-inner>
			<v-sheet
				min-width="70"
				max-width="120"
				v-if="dateFilter"
			><b>{{ prop.dateFilters.find(item => item.value === dateFilter).title }}:</b></v-sheet>
		</template>
		<template #prepend>
			<v-btn
				class="mr-0"
				variant="tonal"
				color="indigo"
				icon="mdi-calendar-weekend-outline"
				@click="active"
			/>
		</template>
	</v-text-field>
	<v-dialog
		v-model="dialog"
		width="auto"
	>
		<v-card class="pa-0">
			<v-date-picker
				elevation="0"
				:multiple="'range'"
				color="indigo"
				hide-header
				show-adjacent-months
				@update:model-value="arg => {
                    start = arg[0]
                    end = arg[arg.length - 1]
                  }"
			>
			
			</v-date-picker>
			<v-divider class="mx-4 border-dashed"/>
			<v-card-actions class="d-flex justify-center">
				<v-btn-group
					border
					divided
				>
					<v-btn
						v-for="dateObj in dateFilters"
						:append-icon="dateObj.icon"
						@click="onPicked(dateObj)"
					>
						{{ dateObj.title }}
					</v-btn>
				</v-btn-group>
			</v-card-actions>
		</v-card>
	</v-dialog>
</template>

<style scoped>

</style>