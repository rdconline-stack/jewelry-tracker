<script setup lang="ts">
const prop = withDefaults(defineProps<{
	entry?: any,
	entryDetail?: any
	width?: number;
}>(), {
	width: 120
});
const fullName = ref<string | null>();
const avatarUrl = ref<string | null>();
const position = ref<string | null>();
const items = ref([])
</script>

<template>
	<v-sheet
		rounded
		border
		:width
		class="d-flex align-center justify-space-between pa-1 border-dotted"
	>
		<div v-if="items && items.length>0">
			<template v-for="item in items">
				<v-avatar
					size="50"
					class="border border-lg border-primary "
					style="margin-right: -20px"
					:image="item?.avatar"
				/>
			</template>
		</div>
		<v-btn
			variant="outlined"
			icon="mdi-plus"
		/>
	</v-sheet>
</template>

<style scoped>

</style>