<script
	setup
	lang="ts"
>
import {UtilDateSingleDate} from "#components";
import {useDateFormat} from "@vueuse/core";

const prop = defineProps<{
	item: any
}>();

const emit = defineEmits<{
	(e: 'close', item: any | null): void
}>();
const refInput = ref()

const submitData = ref<any>({
	invoiceId: prop.item.id,
	paymentAmount: prop.item.remainAmount,
	paymentMethod: null,
	paymentDate: null,
	paymentType: 'paid',
	photoUrls: null,
	description: null,
});

const paymentMethods = ref(['តាមរយះធនាគារ', 'សាច់ប្រាក់', 'ផ្សេងៗ'])

const form = ref()
const photoList = ref([])
const dialog = ref(false);
const componentType = shallowRef();
const eventAndProp = shallowRef({
	event: {},
	prop: {}
});
const loading = ref(false)

const uploadedImg = (event: any) => {
	photoList.value.push(event);
}

const onRemovePhoto = (event: string) => {
	photoList.value.splice(photoList.value.indexOf(event), 1)
}
const pickDate = () => {
	componentType.value = UtilDateSingleDate;
	eventAndProp.value = {
		prop: {
			title: $t('paymentDate'),
			icon: 'mdi-calendar-cursor'
		},
		event: {
			close: (event: any) => {
				if (event) {
					submitData.value.paymentDate = useDateFormat(event, 'YYYY-MM-DD').value;
				}
				dialog.value = false
			}
		}
	}
	dialog.value = true
}
const onSubmit = async () => {
	loading.value = true
	submitData.value.photoUrls = photoList.value.join(';')
	const res = await useInvoiceCheck().createPaymentInvoice(submitData.value);
	if (res) {
		emit('close', res)
	}
	loading.value = false
}
onMounted(() => {
	refInput.value.focus()
})
</script>

<template>
	<v-form v-model="form">
		<v-card>
			<v-card-title class="text-body-2 d-flex flex-row ga-2 align-center">
				<v-icon icon="mdi-plus-circle"/>
				<div>{{ $t('addPayment') }}</div>
				<v-chip
					density="comfortable"
					size="small"
					class="font-weight-bold"
				>{{ item.invoiceNumber }}
				</v-chip>
			</v-card-title>
			<v-divider/>
			<v-card-text class="pa-2 d-flex flex-row ga-2">
				<div>
					<UtilUploadMulti
						:width="400"
						:no-select="true"
						@update:uploaded="uploadedImg"
						@update:remove="onRemovePhoto"
					/>
				</div>
				<div class="d-flex flex-column justify-start ga-3 pt-2">
					<div>
						<v-text-field
							:label="$t('balance')"
							suffix="$"
							type="number"
							hide-spin-buttons
							hide-details
							width="220"
							:model-value="formatNumber(item.remainAmount, 'standard', 2)"
							readonly
							class="font-weight-bold text-indigo"
						/>
					</div>
					<div>
						<v-text-field
							active
							:label="$t('paymentAmount')"
							suffix="$"
							type="number"
							hide-spin-buttons
							width="220"
							ref="refInput"
							v-model="submitData.paymentAmount"
							@focusin="$event.target.select()"
							:rules="[
								v => !!v || $t('needToFill'),
								v => v > 0 || $t('cannotSmallerThan') + '0',
								v =>  v <= item.remainAmount || $t('cannotBiggerThan') + $t('balance')
							]"
						/>
					</div>
					<div>
						<v-select
							:label="$t('paymentMethod')"
							width="220"
							:items="paymentMethods"
							hide-details
							v-model="submitData.paymentMethod"
							:rules="[
								v => !!v || $t('needToFill'),
							]"
						/>
					</div>
					<div>
						<v-text-field
							active
							:label="$t('paymentDate')"
							hide-details
							width="220"
							readonly
							clearable
						>
							<template #default>
								<div class="text-body-2 font-weight-bold">
									{{
										submitData.paymentDate ? useDateFormat(submitData.paymentDate, 'DD/MM/YYYY').value : ''
									}}
								</div>
							</template>
							<template #append>
								<v-btn
									icon="mdi-calendar-cursor"
									@click="pickDate"
								></v-btn>
							</template>
						</v-text-field>
					
					</div>
					<div>
						<v-textarea
							rows="2"
							:label="$t('note')"
							v-model="submitData.description"
						></v-textarea>
					</div>
				</div>
			</v-card-text>
			<v-divider/>
			<v-card-actions>
				<UtilBtnClose @close="emit('close', null)"/>
				<v-spacer/>
				<UtilBtnSubmit
					:loading
					:disabled="!form || loading"
					@submit="onSubmit"
				></UtilBtnSubmit>
			</v-card-actions>
		</v-card>
	</v-form>
	<v-dialog
		v-model="dialog"
		width="auto"
	>
		<component
			:is="componentType"
			v-bind="eventAndProp.prop"
			v-on="eventAndProp.event"
		/>
	</v-dialog>
</template>

<style scoped>

</style>