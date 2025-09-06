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
		:class="[
			'd-flex flex-row justify-space-between align-center bg-transparent',
			size === 'small' ? 'pa-1 text-caption': 'pa-2',
		]"
		elevation="0"
		border
	>
		<v-avatar
			variant="tonal"
			size="40"
			icon="mdi-account-circle"
			:image="useImageUrl(item?.avatarUrl, 100,100)"
		>
		</v-avatar>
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
				class=" text-capitalize text-caption"
				v-if="date && showTimeAgo"
			>{{ useTimeAgo(date).value }}
			</div>
		</v-sheet>
	
	</v-card>
</template>

<style scoped>

</style>