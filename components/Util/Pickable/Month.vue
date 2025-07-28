<script
	setup
	lang="ts"
>
import {useDateFormat} from "@vueuse/core";
import {useDate} from "vuetify";

const prop = defineProps<{
	designs?: any[];
}>()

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

const countByMonthIndex = (index: number): number => {
	if (!prop.designs) return 0;
	return prop.designs.reduce((acc: number, design: any) => {
		const monthIndex = getMonth(new Date(design.start));
		if (monthIndex === index) {
			acc += design.designs.length;
		}
		return acc;
	}, 0);
}
</script>

<template>
	<div class="d-flex flex-row justify-start ga-2 align-center pa-2 pb-1">
		<v-btn
			prepend-icon="mdi-arrow-left-thin-circle-outline"
			@click="cursorYear('prev')"
		>
			{{
				useDateFormat(new Date(selectYear - 1, selectMonthIndex, 1), 'YYYY').value
			}}
		</v-btn>
		<v-sheet
			max-width="1100"
		>
			<v-slide-group
				v-model="selectMonthIndex"
				selected-class="bg-primary"
				mandatory
				show-arrows
				@update:model-value="updateMonth"
			>
				<v-slide-group-item
					v-for="(n, index) in 12"
					:key="n"
					:disabled="validateMonth(index)"
					v-slot="{ isSelected, toggle, selectedClass }"
				>
					<v-card
						class="text-body-2"
						:disabled="validateMonth(index)"
						:class="['ma-0', selectedClass]"
						@click="toggle"
					>
						<div class="py-4 px-7 text-start">
							<v-badge
								offset-x="1"
								color="accent"
								floating
								:content="countByMonthIndex(index)"
								:model-value="countByMonthIndex(index)>0"
							>
								<span>{{
										$t(useDateFormat(new Date(2025, n - 1, 1), 'MMMM').value.toLowerCase())
									}}</span>
							</v-badge>
						</div>
					</v-card>
				</v-slide-group-item>
			</v-slide-group>
		</v-sheet>
		<!--		<v-item-group-->
		<!--			mandatory-->
		<!--			color="orange-accent-4"-->
		<!--			border-->
		<!--			selected-class="font-weight-bold"-->
		<!--			v-model="selectMonthIndex"-->
		
		<!--		>-->
		<!--			<div class="d-flex flex-row align-center">-->
		<!--				<v-sheet-->
		<!--					v-for="(_, index) in 12"-->
		<!--					:disabled="validateMonth(index)"-->
		<!--					border-->
		<!--					class="pa-2 px-5"-->
		<!--				>-->
		<!--					<div>{{ $t(useDateFormat(new Date(2025, index, 1), 'MMMM').value.toLowerCase()) }}</div>-->
		<!--				</v-sheet>-->
		<!--			</div>-->
		<!--			-->
		<!--			&lt;!&ndash;			<v-btn&ndash;&gt;-->
		<!--			&lt;!&ndash;				v-for="(_, index) in 12"&ndash;&gt;-->
		<!--			&lt;!&ndash;				:value="index"&ndash;&gt;-->
		<!--			&lt;!&ndash;				:disabled="validateMonth(index)"&ndash;&gt;-->
		<!--			&lt;!&ndash;			>&ndash;&gt;-->
		<!--			&lt;!&ndash;				<v-badge&ndash;&gt;-->
		<!--			&lt;!&ndash;					:model-value="countByMonthIndex(index)> 0"&ndash;&gt;-->
		<!--			&lt;!&ndash;					:content="countByMonthIndex(index)"&ndash;&gt;-->
		<!--			&lt;!&ndash;					floating&ndash;&gt;-->
		<!--			&lt;!&ndash;					offset-x="15"&ndash;&gt;-->
		<!--			&lt;!&ndash;				>&ndash;&gt;-->
		<!--			&lt;!&ndash;					<div>{{ $t(useDateFormat(new Date(2025, index, 1), 'MMMM').value.toLowerCase()) }}</div>&ndash;&gt;-->
		<!--			&lt;!&ndash;				</v-badge>&ndash;&gt;-->
		<!--			&lt;!&ndash;			</v-btn>&ndash;&gt;-->
		<!--		</v-item-group>-->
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