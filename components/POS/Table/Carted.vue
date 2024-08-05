<script setup lang="ts">
import type {CartItem} from "~/types/pos";
import type {Header} from "~/types/type";

const items = defineModel<CartItem[]>();
const emit = defineEmits<{
	(e: 'remove', index: number): void;
}>()
const headers = ref<Header[]>([
	{
		title: '',
		key: 'index'
	},
	{
		title: '',
		key: 'action',
		align: 'end'
	},
]);

</script>

<template>
	<v-data-table-virtual
		class="border-b"
		:items
		:headers
		:height="$vuetify.display.height - 200"
	>
		<template #top>
			<slot></slot>
			<v-divider/>
		</template>
		<template #headers></template>
		<template #item.index="{index}">
			{{ index + 1 }}.
		</template>
		<template #no-data>
			<UtilEmpty
				image="./empty.png"
				:opacity="50"
			/>
		</template>
		<template #item.action="{index}">
			<v-btn
				variant="text"
				icon="mdi-cancel"
				@click="emit('remove', index)"
			/>
		</template>
	</v-data-table-virtual>
</template>

<style scoped>

</style>