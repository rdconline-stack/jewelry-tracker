<script
	setup
	lang="ts"
>
const holderId = ref()
</script>

<template>
	<div>Pre-order revamp</div>
	<div>
		<v-text-field
			width="200"
			v-model="holderId"
		></v-text-field>
	</div>
	<div>
		<StateMaterialHolder
			:id="holderId"
			#default="{holder}"
		>
			<div>{{ holder }}</div>
		</StateMaterialHolder>
	</div>
</template>

<style scoped>

</style>