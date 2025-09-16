<script
	setup
	lang="ts"
>
const access = useMenu().checkKey('inventory:stone');
</script>
<template>
	<v-sheet
		:height="$vuetify.display.height - 48"
		v-if="access"
	>
		<NuxtPage/>
	</v-sheet>
	<div
		class="fill-height d-flex flex-column align-center justify-center"
		v-if="!access"
	>
		<UtilEmptyAccess/>
	</div>
</template>
<style scoped></style>