<script setup lang="ts">
const reports = ref<any[]>([
	{
		title: $t('report'),
		link: '/report/dashboard',
		icon: 'chart-box',
	},
	{
		title: $t('staff'),
		link: '/report/staff',
		icon: 'account-star',
	},
	{
		title: $t('entry'),
		link: '/report/entry',
		icon: 'clipboard-text-search-outline'
	},
	{
		title: $t('jewelry'),
		link: '/report/jewelry',
		icon: 'sitemap'
	}
]);
const date = ref<string>('week');
</script>
<template>
	<div>
		<div class="pa-2 bg-green-lighten-5 d-flex flex-row ga-2">
			<v-sheet
				rounded
				width="170"
				height="70"
				v-for="report in reports"
				:key="report"
			>
				<v-btn
					block
					class="h-100 text-body-1 font-weight-bold"
					variant="text"
					:append-icon="`mdi-${report.icon}`"
					:to="report.link"
				>
					{{ report.title }}
				</v-btn>
			</v-sheet>
		</div>
		<div class="d-flex flex-row align-center justify-space-between pa-1">
			<v-btn-toggle
				v-model="date"
				color="deep-purple-accent-3"
				rounded="3"
				divided
				group
				border
			>
				<v-btn value="month">
					{{ $t('month') }}
				</v-btn>
				
				<v-btn value="week">
					{{ $t('week') }}
				</v-btn>
				
				<v-btn value="threeDay">
					3 {{ $t('day') }}s
				</v-btn>
				
				<v-btn value="aDay">
					{{ $t('day') }}
				</v-btn>
			</v-btn-toggle>
			<div>
				<v-btn
					color="success"
					variant="tonal"
					class="font-weight-bold"
					:text="$t('filter')"
					append-icon="mdi-filter"
				></v-btn>
			</div>
		</div>
		<v-divider></v-divider>
		<v-sheet
			:height="$vuetify.display.height - 191"
			class="overflow-y-auto"
		>
			<NuxtPage keepalive />
		</v-sheet>
	</div>
</template>
<style scoped>

</style>