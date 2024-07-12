<script setup lang="ts">
import type {ListCast} from "~/types/cast";

const prop = defineProps<{
	item: ListCast
}>();
const emit = defineEmits<{
	(e: 'close', res: any | null): void
}>()
const loading = ref(false);
const submit = async () => {
	loading.value = true;
	const data = await useCast().closableCast({
		castId: prop.item.id,
		isClosed: false
	});
	if (data) {
		loading.value = false;
		emit('close', data)
	}
}
</script>

<template>
	<v-card width="350">
		<v-card-item class="pa-3">
			<div>
				<div class="text-body-2 mb-3 text-error">
					{{ $t('areYouSure') + $t('toClose') + $t('cancel') + $t('cast') }}?
				</div>
				<div class="text-h6 mb-2 d-flex flex-row align-center ga-2">
					ពុម្ភ៖<b>{{ item.entryNumber }}</b>
					<v-chip variant="flat" color="indigo">{{ item.remark }}</v-chip>
				</div>
				<v-alert type="error" variant="text" border="start" class="text-body-2">
					{{ $t('checkBeforeClose') }}
				</v-alert>
			</div>
		</v-card-item>
		<v-divider/>
		<v-card-actions>
			<v-btn
				:text="$t('close')"
				@click="emit('close', null)"
			/>
			<v-spacer/>
			<v-btn
				color="error"
				variant="flat"
				:disabled="loading"
				:loading="loading"
				:text="$t('submit')"
				append-icon="mdi-restart-alert"
				@click="submit"
			/>

		</v-card-actions>
	</v-card>
</template>

<style scoped>

</style>