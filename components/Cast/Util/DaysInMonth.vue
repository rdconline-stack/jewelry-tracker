<script
	setup
	lang="ts"
>
import {useDate} from "vuetify";
import {useDateFormat} from "@vueuse/core";

const emit = defineEmits<{
	(e: 'update:selected', value: string): void
}>()

const years = computed(() => {
	let arrayYears = [2025]
	for (let i = 1; i <= 4; i++) {
		arrayYears.push(currentYear.value - i);
	}
	return arrayYears;
})

const {getDate, getMonth, getYear, endOfMonth, getNextMonth, getPreviousMonth} = useDate();
const currentDate = ref(new Date());

const currentDay = ref(getDate(currentDate.value));
const currentMonth = ref(getMonth(currentDate.value));
const currentYear = ref(getYear(currentDate.value));

const gestureDay = ref<number | undefined>(getDate(currentDate.value));
const gestureMonth = ref(getMonth(currentDate.value));
const gestureYear = ref(getYear(currentDate.value));

const gestureDate = ref(new Date(gestureYear.value, gestureMonth.value, gestureDay.value));
const endDayOfMonth = computed(() => getDate(endOfMonth(gestureDate.value)));


const prevMonth = () => {
	if (gestureMonth.value == 0) {
		gestureMonth.value = 11;
		gestureYear.value--;
	} else if (gestureMonth.value != 0) {
		gestureMonth.value--;
	}
	if (gestureMonth.value != currentMonth.value || gestureYear.value != currentYear.value) {
		gestureDay.value = undefined
	} else {
		gestureDay.value = currentDay.value;
	}
	console.log(gestureMonth.value);
	
	gestureDate.value = new Date(gestureYear.value, gestureMonth.value, 1);
}
const nextMonth = () => {
	if (gestureMonth.value == 11) {
		gestureMonth.value = 0;
		gestureYear.value++;
	} else {
		gestureMonth.value++;
	}
	if (gestureMonth.value != currentMonth.value || gestureYear.value != currentYear.value) {
		gestureDay.value = undefined
	} else {
		gestureDay.value = currentDay.value;
	}
	
	gestureDate.value = new Date(gestureYear.value, gestureMonth.value, 1);
}
const validateDayAfterToday = (index: number) => gestureYear.value == currentYear.value && (gestureMonth.value == currentMonth.value && index >= currentDay.value);
const validateMonthAfterToday = (index: number) => gestureYear.value == currentYear.value && index >= currentMonth.value;

const pickableDate = () => {
	if (gestureDay.value) {
		gestureDate.value = new Date(gestureYear.value, gestureMonth.value, gestureDay.value);
	}
	emit('update:selected', gestureDate.value)
}
</script>

<template>
	<div class="pa-1 d-flex flex-row ga-1 justify-start align-center">
		<div>
			<v-select
				color="primary"
				class="font-weight-bold"
				width="110"
				:items="years"
				density="compact"
				hide-details
				v-model="gestureYear"
			></v-select>
		</div>
		<v-btn
			prepend-icon="mdi-menu-left-outline"
			@click="prevMonth"
		>
			{{ $t(useDateFormat(getPreviousMonth(gestureDate), 'MMMM').value.toLowerCase()) }}
		</v-btn>
		<div class="d-flex flex-row justify-center flex-fill">
			<v-btn-toggle
				divided
				border
				mandatory
				density="compact"
				v-model="gestureDay"
				@update:model-value="pickableDate"
			>
				<v-btn
					size="small"
					color="primary"
					v-for="(_, index) in endDayOfMonth "
					:value="index + 1"
					:disabled="validateDayAfterToday(index)"
				>{{ index + 1 }}
				</v-btn>
			</v-btn-toggle>
		</div>
		
		<v-btn
			append-icon="mdi-menu-right-outline"
			@click="nextMonth"
			:disabled="validateMonthAfterToday(gestureMonth)"
		>
			{{ $t(useDateFormat(getNextMonth(gestureDate), 'MMMM').value.toLowerCase()) }}
		</v-btn>
	</div>
</template>

<style scoped>

</style>