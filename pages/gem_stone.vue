<script
	setup
	lang="ts"
>

const updateFilter = (filter: any) => {
	useUtil().testJson(filter)
};
onMounted(async () => {
	await useStone().listShape()
})
</script>

<template>
	<v-toolbar density="compact">
		<template #prepend>
			<v-icon icon="mdi-diamond-stone"></v-icon>
			<span class="ml-1">GEM STONE</span>
		</template>
		<template #append>
			<v-btn-group
				divided
				border
				density="comfortable"
			>
				<v-btn
					text="POS"
					append-icon="mdi-arrow-up"
					value="pos"
				/>
				<v-btn
					text="import"
					append-icon="mdi-arrow-down"
					value="import"
				/>
				<v-btn
					text="create"
					append-icon="mdi-plus"
					value="create"
				/>
			</v-btn-group>
		</template>
	</v-toolbar>
	<GemStoneFilterItem @update:filter="updateFilter"/>
</template>

<style scoped>

</style>