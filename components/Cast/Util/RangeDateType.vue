<script setup lang="ts">
import {useDateFormat} from "@vueuse/core";

const emit = defineEmits<{
	(e: 'selected', startDate: string, endDate: string, filterDate: 'created_at' | 'completed_at'): void;
	(e: 'clear'): void
}>();
const dialog = ref(false);
const startDate = ref<string | null>();
const endDate = ref<string | null>();
const filterDate = ref<'created_at' | 'completed_at' | null>();
const viewDateRange = ref<string | null>();
const viewFilterDate = ref<string | null>();
const isClear = ref(true);
const updatedDate = (event: any) => {
	startDate.value = event[0];
	endDate.value = event[event.length - 1]
}
const updateSelected = () => {
	if (startDate.value && endDate.value && filterDate.value) {
		viewDateRange.value =
			useDateFormat(startDate.value, 'DD/MM/YYYY').value
			+ ' - '
			+ useDateFormat(endDate.value, 'DD/MM/YYYY').value;
		viewFilterDate.value = filterDate.value;
		emit(
			'selected',
			useDateFormat(startDate.value, 'YYYY-MM-DD').value,
			useDateFormat(endDate.value, 'YYYY-MM-DD').value,
			filterDate.value
		)
		startDate.value = null;
		endDate.value = null;
		filterDate.value = null;
	}
	isClear.value = false
	dialog.value = false
}
const onClear = () => {
	isClear.value = true;
	viewDateRange.value = null;
	viewFilterDate.value = null;
	emit('clear');
}
onMounted(() => {
	startDate.value = null;
	endDate.value = null;
	filterDate.value = null;
})
</script>

<template>
	<v-text-field
		:label="$t('dateRange')"
		hide-details
		hide-spin-buttons
		variant="outlined"
		density="comfortable"
		:active="!!viewDateRange"
		readonly
	>
		<template #append>
			<v-btn
				v-if="isClear"
				variant="tonal"
				size="small"
				icon="mdi-calendar"
				@click="dialog=true"
			/>
			<v-btn
				v-if="!isClear"
				variant="tonal"
				size="small"
				color="error"
				icon="mdi-close-circle-outline"
				@click="onClear"
			/>
		</template>
		<template #default>
			<div class="text-body-2">{{ viewDateRange }}</div>
		</template>
		<template #prepend-inner>
			<span
				v-if="viewFilterDate"
				class="font-weight-bold text-body-2"
			>{{ $t(viewFilterDate) }}: </span>
		</template>
		<template #clear>
			<v-btn>h</v-btn>
		</template>
	</v-text-field>
	<v-dialog
		width="auto"
		v-model="dialog"
		no-click-animation
	>
		<v-card

		>
			<v-card-text class="pa-0">
				<v-date-picker
					width="auto"
					hide-header
					color="success"
					weeks-in-month="dynamic"
					multiple="range"
					@update:model-value="updatedDate"
					:max="new Date()"
				></v-date-picker>
			</v-card-text>
			<v-divider/>
			<v-card-actions class="text-center">
				<v-spacer/>
				<v-btn-toggle
					:disabled="!(startDate && endDate)"
					border
					divided
					v-model="filterDate"
					@update:model-value="updateSelected"
				>
					<v-btn
						:text="$t('createdAt')"
						value="created_at"
						append-icon="mdi-calendar-import"
						class="font-weight-bold px-3"
					/>
					<v-btn
						class="font-weight-bold px-3"
						:text="$t('completedAt')"
						value="completed_at"
						append-icon="mdi-calendar-end"
					/>
				</v-btn-toggle>
				<v-spacer/>
			</v-card-actions>
		</v-card>
	</v-dialog>
</template>

<style scoped>

</style>