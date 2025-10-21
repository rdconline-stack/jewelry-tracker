<script
	setup
	lang="ts"
>
import {useDate} from "vuetify";

const {back} = useRouter();

const {startOfMonth} = useDate()

const startDate = startOfMonth(new Date()).toString();
const endDate = new Date().toString();

onMounted(async () => {
	await useEntryCategory().list();
	await useStaff().list()
})
</script>

<template>
	<v-toolbar density="compact">
		<template #prepend>
			<v-btn
				color="indigo"
				class="font-weight-bold"
				variant="tonal"
				rounded
				prepend-icon="mdi-arrow-left-circle"
				:text="$t('back')"
				@click="back"
			/>
			<div>{{ $t('entryRecap') }}</div>
		</template>
	</v-toolbar>
	<v-sheet
		class="overflow-y-auto"
		:height="$vuetify.display.height -100"
	>
		<div>
			<ReportCardRecord
				:start-date="startDate"
				:end-date="endDate"
			/>
		</div>
		<div class="pa-2 font-weight-bold">ផ្នែកបញ្ជី</div>
		<ReportDashboardElementEntryStatus/>
		<div class="pa-2 font-weight-bold">ផ្នែកគ្រឿង</div>
		<ReportDashboardElementJewellerJW/>
	</v-sheet>
</template>

<style scoped>

</style>