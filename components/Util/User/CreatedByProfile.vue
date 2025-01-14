<script
	setup
	lang="ts"
>
import type {Profile} from "~/types/type";
import {useDateFormat} from "@vueuse/core";

withDefaults(defineProps<{
	item: Profile,
	width?: number,
	date?: string,
}>(), {
	width: 180,
})
</script>

<template>
	<v-card
		:width="width"
		class="d-flex flex-row justify-space-between align-center pa-2"
		elevation="0"
		border
	>
		<v-avatar size="40">
			<UtilImage
				size="40"
				:src="item.coverbackground"
				v-if="item.coverbackground"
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
			<div><span v-if="item.firstname">{{ item.firstname }}</span>
				&nbsp; <span v-if="item.lastname">{{ item.lastname }}</span></div>
			<div
				class="text-indigo"
				v-if="date"
			>{{ useDateFormat(date, 'DD/MM/YY hh:mm A').value }}
			</div>
		</v-sheet>
	
	</v-card>
</template>

<style scoped>

</style>