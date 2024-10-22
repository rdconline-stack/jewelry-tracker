<script
	setup
	lang="ts"
>
// this package is a must
import {
	BarElement,
	CategoryScale,
	Chart as ChartJS,
	Filler,
	Legend,
	LinearScale,
	LineElement,
	PointElement,
	RadialLinearScale,
	Title,
	Tooltip
} from 'chart.js'

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale, RadialLinearScale, PointElement, Filler, LineElement)
defineEmits(['onRefresh']);
withDefaults(defineProps<{
	border?: boolean,
	width?: number | string,
	height?: number,
	loading?: boolean,
	headerClass?: string,
	showBtn?: boolean,
}>(), {
	width: '99%',
	height: 400,
	loading: false,
	border: true,
	showBtn: true,
});
</script>

<template>
	<v-card
		:border
		:width
	>
		<v-card-title
			class="d-flex flex-row justify-space-between align-center text-body-2 pa-1 px-2"
			:class="headerClass"
		>
			<slot name="header-left"/>
			<v-spacer></v-spacer>
			<slot name="header-right"/>
			<v-btn
				v-if="showBtn"
				append-icon="mdi-refresh"
				color="warning"
				variant="tonal"
				text="refresh"
				:loading="loading"
				@click="$emit('onRefresh')"
			></v-btn>
		</v-card-title>
		<v-sheet
			:height="height"
		>
			<slot/>
		</v-sheet>
	</v-card>
</template>

<style scoped>

</style>