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
const currentYear = getYear(currentDate);
const currentMonth = getMonth(currentDate);
const selectMonthIndex = ref<any>(getMonth(currentDate));
const selectYear = ref(getYear(currentDate));

const validateYear = computed(() => selectYear.value >= currentYear);

const validateMonth = (currentIndex: number) => {
	return validateYear.value && currentMonth < currentIndex;
}
const updateMonth = (): void => {
	emit('selected:month', selectMonthIndex.value, selectYear.value);
}
const cursorYear = (type: 'prev' | 'next') => {
	if (type === 'next') {
		selectYear.value = selectYear.value + 1;
	} else if (type === 'prev') {
		selectYear.value = selectYear.value - 1;
	}
	selectMonthIndex.value = null
}
</script>

<template>
	<div class="d-flex flex-row justify-start ga-2 align-center pa-2 pb-1">
		<v-btn
			prepend-icon="mdi-arrow-left-thin-circle-outline"
			@click="cursorYear('prev')"
		>{{
				useDateFormat(new Date(selectYear - 1, selectMonthIndex, 1), 'YYYY').value
			}}
		</v-btn>
		<v-btn-toggle
			mandatory
			density="compact"
			divided
			color="orange-accent-4"
			border
			selected-class="font-weight-bold"
			v-model="selectMonthIndex"
			@update:model-value="updateMonth"
		>
			<v-btn
				v-for="(_, index) in 12"
				:value="index"
				:disabled="validateMonth(index)"
			>{{ $t(useDateFormat(new Date(2025, index, 1), 'MMMM').value.toLowerCase()) }}
			</v-btn>
		</v-btn-toggle>
		<v-btn
			:disabled="validateYear"
			append-icon="mdi-arrow-right-thin-circle-outline"
			@click="cursorYear('next')"
		>{{
				useDateFormat(new Date(selectYear + 1, selectMonthIndex, 1), 'YYYY').value
			}}
		</v-btn>
	</div>
</template>

<style scoped>

</style>