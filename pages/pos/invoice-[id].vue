<script setup lang="ts">
import {useToNumber} from "@vueuse/core";
import type {Invoice} from "~/types/pos";

const id = computed(() => useToNumber(<string>useRoute().params.id).value);
const {back} = useRouter()
const detail = ref<Invoice>();
const loading = ref(false);
const fetchItem = async () => {
	loading.value = true
	const data = await usePOS().invoiceById({
		id: id.value
	});
	if (data) {
		detail.value = data
	}
	loading.value = false
	
}
watchEffect(() => {
	if (id.value) {
		fetchItem();
	}
})
</script>

<template>
	<v-toolbar density="compact">
		<template #prepend>
			<v-btn
				prepend-icon="mdi-arrow-left-circle"
				rounded
				color="indigo"
				variant="tonal"
				class="font-weight-bold"
				:text="$t('return')"
				@click="back"
			/>
		</template>
	</v-toolbar>
	<div class="d-flex flex-row pa-2 ga-2">
		<v-sheet width="400">
			<v-text-field
				:label="$t('invoiceNumber')"
				:model-value="detail.number"
			></v-text-field>
		</v-sheet>
		<v-sheet class="bg-indigo flex-fill"></v-sheet>
		
	</div>
	<v-overlay
		:model-value="loading"
		class="align-center justify-center"
		contained
	>
		<v-progress-circular
			color="primary"
			size="64"
			indeterminate
		></v-progress-circular>
	</v-overlay>
</template>

<style scoped>

</style>