<script
	setup
	lang="ts"
>
import {useDateFormat} from "@vueuse/core";
import {useDate} from "vuetify";

const prop = withDefaults(defineProps<{
	designs?: any[];
	size?: 'small' | 'medium' | 'large';
}>(), {
	size: 'small'
});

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
		const year = getYear(new Date(design.end));
		if (monthIndex === index && year === selectYear.value) {
			acc += design.designs.length;
		}
		return acc;
	}, 0);
};
const classSize = computed(() => {
	switch (prop.size) {
		case 'small':
			return 'pa-2 px-5';
		case 'medium': {
			return 'py-4 px-7'
		}
	}
})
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
						<div
							:class="classSize"
						>
							<v-badge
								offset-x="2"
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