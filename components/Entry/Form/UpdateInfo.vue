<script
	setup
	lang="ts"
>

defineProps<{
	item: any
}>()
const emit = defineEmits<{
	(e: 'close'): void;
}>()
const editData = ref({
	photos: [],
	remark: null
});


</script>

<template>
	<v-card>
		<v-card-title class="d-flex flex-row align-center ga-2 text-body-2 text-info">
			<v-icon icon="mdi-information-variant"/>
			<b>កែប្រែពត៏មានកញ្ចប់</b>
		</v-card-title>
		<v-divider/>
		<v-card-text class="pa-1">
			<UtilUploadMultiple
				:init-urls="item.photoUrls"
				#="{pick, views}"
			>
				<v-btn
					@click="pick"
					block
					:text="$t('uploadMore')"
					append-icon="mdi-image-plus-outline"
				></v-btn>
				<v-list
					class="overflow-y-auto"
					height="300"
				>
					
					<v-list-item v-for="v in views">
						{{ v }}
					</v-list-item>
				</v-list>
			</UtilUploadMultiple>
			<v-responsive
				min-width="300"
				class="py-2"
			>
				<v-textarea
					rows="2"
					v-model="editData.remark"
					:label="$t('remark')"
					density="comfortable"
					variant="outlined"
					hide-details
				/>
			</v-responsive>
			<v-divider></v-divider>
			<v-card-actions>
				<UtilBtnClose @close="emit('close')"/>
				<v-spacer/>
				<slot name="action"/>
			</v-card-actions>
		
		</v-card-text>
	</v-card>
</template>

<style scoped>

</style>