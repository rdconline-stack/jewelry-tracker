<script
	setup
	lang="ts"
>
// this package is a must
import Chart from "chart.js/auto";
import {
	Chart as ChartJS,
	Title,
	Tooltip,
	Legend,
	BarElement,
	CategoryScale,
	LinearScale,
	RadialLinearScale,
	PointElement,
	Filler,
	LineElement
} from 'chart.js'

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale, RadialLinearScale, PointElement, Filler, LineElement)
defineEmits(['onRefresh']);
withDefaults(defineProps<{
	width?: number | string,
	height?: number,
	loading?: boolean,
	headerClass?: string
}>(), {
	width: '99%',
	height: 400,
	loading: false,
});
</script >

<template >
	<v-card
		elevation="0"
		class="pa-5 border"
		:width
	>
		<v-card-title
			class="d-flex"
			:class="headerClass"
		>
			<slot name="header-left"/>
			<v-spacer ></v-spacer >
			<slot name="header-right"/>
			<v-btn
				style="position: absolute; right: 0; top: 0;"
				icon="mdi-refresh"
				variant="text"
				:loading="loading"
				@click="$emit('onRefresh')"
			></v-btn >
		</v-card-title >
		<v-sheet
			:height="height"
			class="px-2"
		>
			<slot />
		</v-sheet >
	</v-card >
</template >

<style scoped>

</style >