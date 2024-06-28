<script setup lang="ts">
import type {ListCast} from "~/types/cast";

defineProps<{
	item: ListCast
}>()
const emit = defineEmits<{
	(e: 'close', item: ListCast | null): void
}>();
const submitData = ref<ListCast>()
</script>

<template>
	<v-card width="400">
		<v-card-title class="text-body-2">
			<span>{{$t('acceptCast')}}</span>
		</v-card-title>
		<v-divider />
		<v-divider />
		<v-card-actions>
			<v-btn
				:text="$t('close')"
				@click="emit('close', null)"
			/>
		</v-card-actions>
	</v-card>
</template>

<style scoped>

</style>