<script setup lang="ts">
const router = useRouter();
</script>

<template>
	<div class="pa-3">
		<v-btn
			:text="$t('back') + $t('table')"
			@click="router.back()"
		/>
	</div>
	<v-divider/>
	create new wax
</template>

<style scoped>

</style>