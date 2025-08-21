<script
	setup
	lang="ts"
>

const props = defineProps<{
	item?: any
}>();

const emit = defineEmits<{}>();
const form = ref<boolean>();
const groupCustomer = ref();
const categoryIds = ref([]);
const submitData = ref<any>({
	id: null,
	categoryId: null,
	avatarUrl: null,
	description: null,
	materialCode: null,
	netLevel: null,
	initWeight: null,
	customerId: null,
	referenceCode: null
});

const loading = ref(false);
const onSubmit = async () => {
	loading.value = true;
	submitData.value.categoryId = categoryIds.value[0];
	try {
		const response = await useJewelry().upsert(submitData.value);
		if (response) {
			emit('close', submitData);
		}
	} catch (e) {
		console.error(e);
	} finally {
		loading.value = false;
	}
	loading.value = false
}
const title = computed(() => {
	return props.item ? 'បង្កើតគ្រឿងជួសជុលបន្ត' : $t('addJewelryFixType');
});
const validate = computed(() => {
	submitData.value.categoryId = categoryIds.value[0];
	return [
		{
			icon: 'mdi-tooltip-image-outline',
			title: 'រូបភាព',
			description: 'តម្រូវបញ្ចូល!',
			key: 'avatarUrl',
			value: !!(submitData.value.avatarUrl),
		},
		{
			icon: 'mdi-reiterate',
			title: 'លេខកូដយោង',
			description: 'តម្រូវបញ្ចូល!',
			key: 'referenceCode',
			value: !!(submitData.value.referenceCode),
		},
		{
			icon: 'mdi-shape-outline',
			title: 'ម៉ូតគ្រឿង',
			description: 'តម្រូវជ្រើសរើស និងបំពេញ',
			key: 'categoryId',
			value: !!(submitData.value.categoryId),
		},
		{
			icon: 'mdi-account-heart',
			title: 'អតិថិជន',
			description: 'តម្រូវជ្រើសរើស និងបំពេញ',
			key: 'customerId',
			value: !!(submitData.value.customerId),
		},
		{
			icon: 'mdi-water-percent',
			title: 'វត្ថុធាតុ និងទឹកគ្រឿង..',
			description: 'តម្រូវជ្រើសរើសធាតុ ហើយបញ្ជូលកម្រិតនៅចន្លោះ 1->100',
			key: 'materialCode',
			value: (submitData.value.materialCode && submitData.value.netLevel > 0 && submitData.value.netLevel <= 100),
		},
		{
			icon: 'mdi-scale-unbalanced',
			title: 'ទម្ងន់គ្រឿង',
			description: 'តម្រូវបញ្ជូលយ៉ាងតិច 1',
			key: 'initWeight',
			value: (submitData.value.initWeight && submitData.value.initWeight > 0),
		},
	]
})
onMounted(() => {
	if (props.item) {
		categoryIds.value = [props.item.categoryId];
		Object.keys(submitData.value).forEach((key) => {
			submitData.value[key] = props.item[key];
		})
		submitData.value.referenceCode = props.item.code;
		submitData.value.initWeight = null;
		submitData.value.id = null;
	}
})

</script>

<template>
	<UtilDialogCard
		:title
		icon="tag-plus-outline"
	>
		<v-form
			v-model="form"
		>
			<v-card-text class="pa-0 d-flex flex-row">
				<v-sheet
					width="250"
					class="text-center d-flex flex-column align-center ga-3 justify-center"
				>
					<h4>{{ $t('jewelry') + $t('photo') }}</h4>
					<UtilViewUpload
						:width="200"
						:height="200"
						:crop="true"
						:init-view="useImageUrl(submitData.avatarUrl, 200, 200)"
						watermarkText=" "
						@uploaded="args => {
                             submitData.avatarUrl = args
                        }"
					/>
				</v-sheet>
				<div class="flex-fill d-flex flex-column pt-2 pr-2">
					<div class="d-flex flex-row ga-2">
						<v-text-field
							:label="$t('referenceCode')"
							placeholder="ex: គ្រឿងភ្ងៀវ..."
							min-width="130"
							max-width="130"
							:autofocus="!item"
							:readonly="!!item"
							@focus="$event.target.select()"
							v-model="submitData.referenceCode"
						/>
						<JewelryUtilCategorySelect
							:read-only="!!item"
							mode-only
							v-model="categoryIds"
						/>
					</div>
					<v-sheet>
						<CustomerUtilSelect
							:readonly="!!item"
							v-model:group="groupCustomer"
							v-model:customer-id="submitData.customerId"
						/>
					</v-sheet>
					<v-sheet
						class="d-flex flex-row align-center ga-2"
					>
						<v-sheet width="275">
							<JewelryUtilMaterialSelect
								:readonly="!!item"
								v-model:code="submitData.materialCode"
								v-model:level="submitData.netLevel"
							/>
						</v-sheet>
						<div>
							<v-text-field
								max-width="120"
								:label="$t('weightInit')"
								hide-spin-buttons
								type="number"
								:autofocus="!!item"
								v-model="submitData.initWeight"
							></v-text-field>
						</div>
					</v-sheet>
					
					<v-textarea
						class="text-caption"
						rows="3"
						:label="$t('remark')"
						variant="outlined"
						v-model="submitData.description"
					></v-textarea>
				</div>
			</v-card-text>
		</v-form>
		<template #submit>
			<v-menu
				location="bottom center"
				open-on-hover
			>
				<template v-slot:activator="{ props }">
					<div
						v-bind="props"
					>
						<v-btn
							variant="elevated"
							elevation="5"
							color="success"
							:text="$t('submit')"
							append-icon="mdi-arrow-down"
							:loading="loading"
							:disabled="loading || !validate.every(item => item.value)"
							@click="loading ? undefined : onSubmit()"
						></v-btn>
					</div>
				</template>
				
				<v-list
					v-if="!validate.every(item => item.value)"
					min-width="300"
					lines="two"
					class="ma-0 pa-0"
				>
					<v-list-item
						class="text-body-2"
						density="compact"
						v-for="(item, index) in validate"
						:key="index"
						:class="{'border-b': index < validate.length}"
					>
						<template #prepend>
							<v-avatar
								:icon="item.icon"
								variant="tonal"
							/>
						</template>
						<template #title><span class="text-body-2">{{ item.title }}</span></template>
						<template #subtitle>
							<span class="text-caption">{{ item.description }}</span>
						</template>
						<template #append>
							<v-icon
								v-if="item.value"
								color="success"
								icon="mdi-check-circle-outline"
							/>
							<v-icon
								v-else
								color="error"
								icon="mdi-alert-circle"
							/>
						</template>
					</v-list-item>
				</v-list>
			</v-menu>
		</template>
	</UtilDialogCard>

</template>

<style scoped>

</style>