<script setup lang="ts">
const emit =  defineEmits<{
	(e: 'filter', filter: any): void;
}>();
const filter = ref<any>({

})
</script>

<template>
	<div class="d-flex flex-row align-center">
		<v-responsive
			max-width="250"
			class="pa-3"
		>
			<v-text-field
				:label="$t('search')"
				hide-details
				variant="outlined"
				append-inner-icon="mdi-magnify"
			/>
		</v-responsive>
		<v-btn @click="emit('filter', filter)" icon="mdi-magnify"/>
	</div>
</template>

<style scoped>

</style>