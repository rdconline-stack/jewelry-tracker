<script
	setup
	lang="ts"
>
import {useArrayFilter} from "@vueuse/core";

const prop = defineProps<{ item: any }>();
const emit = defineEmits<{
	(e: 'close', res: any | null): void
}>();
const submitData = ref<any>({
	jewelryId: prop.item.id,
	photoUrls: null,
	note: null
})
const reasons = computed(() => {
	return prop.item.parentCode ? ['ខូចនៅពុម្ភ', 'ពុកមិនត្រូវការប្រើ', 'បង្កើតខុសគ្រឿង'] : ['ខុសកូដ', 'អតិថិជនឈប់យក', 'Clear បញ្ជី']
});

const photos = ref<any[]>([]);
const uploadImage = (event: any) => {
	photos.value.push(event);
}
const removeImage = (event: any) => {
	if (photos.value && photos.value.length > 0) {
		photos.value = useArrayFilter(photos.value, (value: any) => value != event).value;
	}
}
const validateDeleteWithWeight = computed(() => {
	if (prop.item.updatedWeight <= 0 && prop.item.initWeight <= 0) {
		return false
	} else if (prop.item.updatedWeight > 0 || prop.item.initWeight > 0) {
		return !useMenu().checkKey('jewelry:delete-with-weight');
	}
	return true
})
const loading = ref(false);
const onSubmit = async () => {
	loading.value = true;
	if (photos.value && photos.value.length > 0) {
		submitData.value.photoUrls = '';
		photos.value.forEach(value => {
			submitData.value.photoUrls += `${value};`
		})
	}
	const res = await useJewelry().cancel(submitData.value)
	if (res) {
		emit('close', res)
	}
	loading.value = false;
}
</script>

<template>
	<UtilDialogCard
		@close="emit('close', null)"
		:title="item.parentCode ?$t('delete') + $t('complement') : $t('delete') + $t('jw')"
		icon="delete-alert-outline"
	>
		<template #default>
			<v-sheet
				border
				rounded
				class="d-flex flex-column pa-3 ga-2"
			>
				<UtilJewelryInformation
					:item
					:width="365"
					:show-material="true"
					:dialog-image="true"
					:hide-weight="false"
					:show-weight-type="item.parentCode ? 'init':'update'"
				/>
				
				<div>
					<v-alert
						v-if="validateDeleteWithWeight"
						color="error"
						class="text-caption"
						density="compact"
						icon="mdi-alert-circle"
					>ចំណាំ៖ លុបបានលុះត្រាតែទូទាត់ទម្ងន់គ្រឿងរួចជាមុនសិន
					</v-alert>
				</div>
				<div>
					<UtilReasons
						:disabled="validateDeleteWithWeight"
						v-model:value="submitData.note"
						:reasons
					/>
				</div>
				<pre class="text-body-2">រូបភាពផ្សេងៗ</pre>
				<UtilUploadMulti
					:disabled="validateDeleteWithWeight"
					:height="280"
					:no-select="true"
					@update:uploaded="uploadImage"
					@update:remove="removeImage"
				/>
			</v-sheet>
		</template>
		<template #submit>
			<v-btn
				@click="onSubmit"
				color="error"
				:loading
				append-icon="mdi-checkbox-marked-circle-outline"
				variant="flat"
				:text="$t('delete')"
				:disabled="validateDeleteWithWeight || !submitData.note"
			/>
		</template>
	</UtilDialogCard>
</template>

<style scoped>

</style>