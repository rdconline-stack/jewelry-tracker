<script
	setup
	lang="ts"
>
import {invoiceSampleStatuses} from "~/utils/status";

const invoiceStatuses = invoiceSampleStatuses
const prop = defineProps<{
	item: any
}>()

const emit = defineEmits<{
	(e: 'close', res?: any): void
}>();

const status = ref<string[]>([])

const loading = ref(false)
const onSubmit = async () => {
	loading.value = true;
	const res = await useSampleInvoice().update({
		id: prop.item.id,
		status: status.value[0]
	})
	if (res) {
		emit('close', res)
	}
	loading.value = false
}
onMounted(() => {
	status.value[0] = prop.item.status
})
</script>

<template>
	<UtilDialogCard
		icon="swap-vertical-circle-outline"
		:title="$t('change') + $t('status') + '  ' + item?.metadata?.invoiceNumber"
		@close="emit('close')"
	>
		<v-list
			min-width="300"
			class="ma-1 pa-0"
			mandatory
			border
			rounded
			variant="flat"
			item-value="value"
			color="primary"
			v-model:selected="status"
		>
			<v-list-item
				v-for="(st, index) in invoiceStatuses"
				:key="index"
				:value="st.value"
				:title="st.title"
				:append-icon="st.icon"
				:color="st.color"
				:class="index < invoiceStatuses.length - 1? 'border-b' : ''"
			>
			</v-list-item>
		</v-list>
		<template #submit>
			<v-btn
				append-icon="mdi-swap-horizontal-circle-outline"
				variant="flat"
				text="submit"
				:loading
				:disabled="loading || !status"
				@click="onSubmit"
			/>
		</template>
	</UtilDialogCard>
</template>

<style scoped>

</style>