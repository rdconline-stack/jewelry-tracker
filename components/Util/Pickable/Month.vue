<script
	setup
	lang="ts"
>
import {useDateFormat} from "@vueuse/core";
import {useDate} from "vuetify";

const emit = defineEmits<{
	(e: 'selected:month', monthIndex: number, year: number): void
}>()

const {getMonth, getYear,} = useDate()
const currentDate = new Date();
const currentMonthIndex = ref<any>(getMonth(currentDate));
const currentYear = ref(getYear(currentDate));
const updateMonth = (): void => {
	emit('selected:month', currentMonthIndex.value, currentYear.value);
}
const cursorYear = (type: 'prev' | 'next') => {
	if (type === 'next') {
		currentYear.value = currentYear.value + 1;
	} else if (type === 'prev') {
		currentYear.value = currentYear.value - 1;
	}
	currentMonthIndex.value = null
}
</script>

<template>
	<div class="d-flex flex-row justify-start ga-2 align-center pa-2 pb-1">
		<v-btn
			prepend-icon="mdi-arrow-left-thin-circle-outline"
			@click="cursorYear('prev')"
		>{{
				useDateFormat(new Date(currentYear - 1, currentMonthIndex, 1), 'YYYY').value
			}}
		</v-btn>
		<v-btn-toggle
			mandatory
			density="compact"
			divided
			color="orange-accent-4"
			border
			selected-class="font-weight-bold"
			v-model="currentMonthIndex"
			@update:model-value="updateMonth"
		>
			<v-btn
				v-for="(_, index) in 12"
				:value="index"
			>{{ $t(useDateFormat(new Date(2025, index, 1), 'MMMM').value.toLowerCase()) }}
			</v-btn>
		</v-btn-toggle>
		<v-btn
			append-icon="mdi-arrow-right-thin-circle-outline"
			@click="cursorYear('next')"
		>{{
				useDateFormat(new Date(currentYear + 1, currentMonthIndex, 1), 'YYYY').value
			}}
		</v-btn>
	</div>
</template>

<style scoped>

</style>