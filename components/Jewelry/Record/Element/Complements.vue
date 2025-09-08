<script
	setup
	lang="ts"
>

const complements = defineModel({
	default: []
});
const id = defineModel('id', {
	default: null,
})
</script>

<template>
	<v-btn-toggle
		v-model="id"
		border
		mandatory
		divided
	>
		<v-btn
			v-for="c in complements"
			:key="c.id"
			:value="c.id"
			color="primary"
		>
			<v-badge
				floating
				color="accent"
				dot
				:model-value="!c.isMain"
			><span>{{ c.jewelryCode }}</span></v-badge>
		</v-btn>
	</v-btn-toggle>
</template>

<style scoped>

</style>