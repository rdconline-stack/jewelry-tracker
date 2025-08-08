<script
	setup
	lang="ts"
>
import type {Profile} from "~/types/type";

withDefaults(defineProps<{
	item: Profile,
	width?: number | string,
	date?: string,
	format?: string,
	size?: 'small' | 'medium' | 'large',
	showTimeAgo?: boolean,
}>(), {
	width: 180,
	size: 'medium',
	format: 'DD/MM/YY hh:mm A',
	showTimeAgo: false,
})
</script>

<template>
	<v-card
		:width
		class="d-flex flex-row justify-space-between align-center pa-2 bg-transparent"
		elevation="0"
		border
	>
		<v-avatar
			v-if="item?.avatarUrl"
			:image="useImageUrl(item?.avatarUrl, 80,80)"
			:size="size == 'small' ? 30 : 40"
		>
		</v-avatar>
		<v-avatar
			icon="mdi-account-circle"
			v-else
		></v-avatar>
		<v-sheet
			width="140"
			class="text-end text-caption  bg-transparent"
		>
			<div>
				<span class="font-weight-bold">{{ item?.fullName }}</span>
			</div>
			<div
				class="text-indigo font-weight-bold"
				v-if="date"
			>{{ useDateFormat(date, format).value }}
			</div>
			<div
				class=" text-capitalize"
				v-if="date && showTimeAgo"
			>{{ useTimeAgo(date).value }}
			</div>
		</v-sheet>
	
	</v-card>
</template>

<style scoped>

</style>