<script setup lang="ts">
import type {Profile} from "~/types/type";
import {useDateFormat} from "@vueuse/core";

withDefaults(defineProps<{
	format?: string,
	showDay?: boolean,
	createdAt: string,
	createdByProfile: Profile,
	updatedAt?: string,
	updatedByProfile?: Profile,
}>(), {
	format: 'DD/MM/YY',
	showDay: true
});
const showUpdate = ref(false)
</script>

<template>
	<v-card
		min-width="200"
		border
		elevation="0"
		:class="showUpdate? 'bg-grey-lighten-3':''"
		class="d-flex flex-row justify-space-between align-center pa-2 ga-2"
	>
		<template v-if="!showUpdate">
			<v-avatar>
				<UtilImage
					:src="createdByProfile.coverbackground || ''"
				/>
			</v-avatar>
			<div>
				<div class="text-caption">{{ useDateFormat(createdAt, format).value }}<b
					v-if="showDay">({{ $t(useDateFormat(createdAt, 'ddd').value) }})</b></div>
				<div>{{ createdByProfile.firstname }} {{ createdByProfile.lastname }}</div>
			</div>
		</template>
		<template v-if="showUpdate && updatedByProfile">
			<v-avatar variant="flat">
				<UtilImage
					:src="updatedByProfile.coverbackground || ''"
				/>
			</v-avatar>
			<div class="flex-fill">
				<div class="text-caption">{{ useDateFormat(updatedAt, format).value }}<b
					v-if="showDay">({{ $t(useDateFormat(updatedAt, 'ddd').value) }})</b></div>
				<div>{{ updatedByProfile.firstname }} {{ updatedByProfile.lastname }}</div>
			</div>
		</template>
		<v-spacer/>
		<v-tooltip
			:text=" showUpdate ? $t('clickToViewCreateInfo') : $t('clickToViewUpdateInfo')"
			#activator="{props}"
		>
			<v-btn
				v-bind="props"
				size="small"
				variant="text"
				:icon="showUpdate? 'mdi-calendar-start':'mdi-calendar-sync-outline'"
				:color="showUpdate? 'success':'indigo'"
				@click="()=>{showUpdate = !showUpdate}"
			/>
		</v-tooltip>
	</v-card>
</template>

<style scoped>

</style>