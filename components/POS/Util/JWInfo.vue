<script setup lang="ts">
import type {ObtainableItem} from "~/types/pos";

const item = defineModel<ObtainableItem>('item');
</script>

<template>
	<v-card
		v-if="item"
		elevation="0"
		border
		min-width="120"
		max-width="250"
		density="compact"
		class="pa-0 d-flex flex-row justify-space-between"
	>
		<UtilImage
			:width="70"
			:height="65"
			:src="item.avatarUrl"
			:border="false"
			:dialog="true"
		
		/>
		<div class="flex-fill bg-blue-grey-lighten-5 d-flex flex-column align-end pr-2">
			<div>
				<b v-if="item.categoryId">{{item.categoryId}}-</b>
				<span>{{ item.title }}</span>
			</div>
			<div class="text-deep-purple-darken-4 font-weight-bold" v-if="item.jewelryCode">{{ item.jewelryCode }}</div>
			<div>
				<template v-if="item.grade">
					ខ្នាត: <b>{{item.grade}}</b>
				</template>
				<template v-if="item.size">
					, ទំហំ: <b>{{item.size}}</b>
				</template>
			</div>
		</div>
	</v-card>
</template>

<style scoped>

</style>