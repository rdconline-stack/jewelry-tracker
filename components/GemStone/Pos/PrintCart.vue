<script
	setup
	lang="ts"
>
defineProps<{
	item: any
}>();
const emit = defineEmits<{
	(e: 'close');
}>()
</script>

<template>
	<v-card
		min-height="700"
		min-width="750"
	>
		<v-card-title class="text-body-2 font-weight-bold">
			{{ item.invoiceNumber }}
		</v-card-title>
		<v-divider/>
		<GemStonePosPrintTemplate
			:id="item.id"
			#default="{print}"
		>
			<v-spacer></v-spacer>
			<v-card-actions>
				<UtilBtnClose @close="emit('close')"/>
				<v-spacer/>
				<UtilBtnSubmit
					text="print"
					append-icon="mdi-printer"
					@submit="print"
				></UtilBtnSubmit>
			</v-card-actions>
		
		</GemStonePosPrintTemplate>
	</v-card>
</template>

<style scoped>

</style>