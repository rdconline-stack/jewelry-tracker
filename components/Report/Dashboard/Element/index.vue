<script
	setup
	lang="ts"
>
import ChartDataLabels from 'chartjs-plugin-datalabels';
import annotationPlugin from 'chartjs-plugin-annotation';
import {
	ArcElement,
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
	Tooltip,
} from 'chart.js'

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale, RadialLinearScale, PointElement, Filler, LineElement, ArcElement, ChartDataLabels, annotationPlugin);


withDefaults(
	defineProps<{
		height?: number
	}>(),
	{
		height: 400
	}
)
</script>

<template>
	<v-card
		border
	>
		<slot name="top"></slot>
		<v-sheet
			:height
			class="pa-1"
		>
			<slot></slot>
		</v-sheet>
		<slot name="bottom"></slot>
	</v-card>
</template>

<style scoped>

</style>