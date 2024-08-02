<script setup lang="ts">
import type {ObtainableItem} from "~/types/pos";

type SubmitItem = {

}& ObtainableItem;

defineProps<{
	item: ObtainableItem
}>();
const emit = defineEmits<{
	(e: 'close'): void,
	(e: 'add', item: any): void;
}>();
const submittedItem = ref<any>({

});
</script>

<template>
	<v-card width="600">
		{{ item }}
		<v-card-actions>
			<v-btn
				:text="$t('close')"
				@click="emit('close')"
			/>
			<v-spacer/>
			<v-btn
				variant="flat"
				:text="$t('submit')"
				@click="emit('add', submittedItem)"
			/>
		</v-card-actions>
	</v-card>
</template>

<style scoped>

</style>