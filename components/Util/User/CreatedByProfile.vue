<script
	setup
	lang="ts"
>
import type {Profile} from "~/types/type";

withDefaults(defineProps<{
	item: Profile,
	width?: number,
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
		class="d-flex flex-row justify-space-between align-center pa-2"
		elevation="0"
		border
	>
		<v-avatar :size="size == 'small' ? 30 : 40">
			<UtilImage
				v-if="item.avatarUrl"
				:src="item.avatarUrl"
				:size="size == 'small' ? 30 : 40"
			></UtilImage>
			<v-icon
				icon="mdi-account-circle"
				v-else
			></v-icon>
		</v-avatar>
		<v-sheet
			width="140"
			class="text-end text-caption font-weight-bold"
		>
			<div>
				<span>{{ item.fullName }}</span>
			</div>
			<div
				class="text-indigo"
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