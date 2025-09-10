<script
	setup
	lang="ts"
>
const prop = defineProps<{
	item: any
}>();
const title = ref();
const icon = ref();
const payload = ref({
	id: prop.item.id,
	status: 'cut',
	note: null,
	photoUrls: null,
	weightResult: null
});
const notes = ref<string[]>(['ពុកគ្រឿង', 'ចាក់មកមិនមានគ្រឿង', 'ដាច់', 'ខុសទឹក'])
const submit = async () => {
	jsonLog(payload.value)
}
</script>

<template>
	<UtilDialogCard
		:title
		:icon
	>

		<template #default>
			<div class="d-flex flex-row align-start">
				<div>
					<PrintElementOrder
						:is-print="false"
						:item
					/>
				</div>
				<div class="d-flex flex-column ga-3 pa-2 text-body-2">
					<div class="d-flex flex-row justify-space-between align-center">
						<pre>ស្ថានភាពគ្រឿង៖</pre>
						<v-btn-toggle
							border
							divided
							mandatory
							v-model="payload.status"
						>
							<v-btn
								color="success"
								value="cut"
							>ប្រើប្រាស់បាន
							</v-btn>
							<v-btn
								color="error"
								append-icon="mdi-image-broken-variant"
								value="broken"
							>{{ $t('broken') }}
							</v-btn>
						</v-btn-toggle>
					</div>
					<div class="d-flex flex-row justify-space-between align-center">
						<pre>រូបថតកាត់៖</pre>
						<UtilViewUpload
							:width="200"
							:height="150"
							:crop="true"
							@uploaded="value => {
							payload.photoUrls = value
						}"
						/>
					</div>
					<v-text-field
						autofocus
						min-width="330"
						:label="$t('weight')"
						type="number"
						v-model="payload.weightResult"
					/>

					<v-alert
						icon="mdi-alert-circle"
						density="compact"
						color="error"
						v-if="payload.status == 'broken'"
					>
						<span class="text-body-2">ទម្ងន់គ្រឿងខូចត្រូវតែដាក់ចូលទម្ងន់ដើមពុម្ភ!</span>
					</v-alert>
					<CastUtilNote
						:title="$t('reason')"
						:notes
						show-rq
						@change="note => {
							payload.note = note;
						}"
					/>
				</div>
			</div>
		</template>
		<template #submit>
			<v-btn @click="submit">{{ $t('cut') }}</v-btn>
		</template>
	</UtilDialogCard>
</template>

<style scoped>

</style>