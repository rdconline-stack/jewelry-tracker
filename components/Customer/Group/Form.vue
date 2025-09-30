<script
	setup
	lang="ts"
>
import {mainColors} from "#imports";
import type {PaymentMethod} from "~/types/model/payment-method";


const props = defineProps<{
	item?: any
}>()
const emit = defineEmits<{
	(e: 'close', item?: any): void
}>()
const title = props.item ? $t('updateGroupInformation') : $t('createNewGroup');
const icon = props.item ? 'update' : 'plus';

const loading = ref(false);
const form = ref();

const dialog = ref(false);
const payload = ref<any>({
	id: null,
	color: null,
	code: null,
	isActive: true,
	paymentMethods: []
});

const paymentMethods = ref<PaymentMethod[]>([]);
const addToPaymentMethods = (e: PaymentMethod): void => {
	paymentMethods.value.push({...e})
	dialog.value = false;
}

const submit = async () => {
	const {valid} = await form.value.validate();
	if (valid) {
		loading.value = true;
		payload.value.paymentMethods = paymentMethods.value
		let res = null
		if (!props.item) {
			res = await useCustomer().createGroup(payload.value);
		} else if (useMenu().checkKey('customer:update_group')) {
			res = await useCustomer().updateGroup(payload.value);
		}
		if (res) emit('close', res);
		loading.value = false;
	}
}
onMounted(() => {
	if (props.item) {
		Object.keys(payload.value).forEach((key) => {
			payload.value[key] = props.item[key];
		})
		if (payload.value.paymentMethods) {
			payload.value.paymentMethods.forEach((paymentMethod: PaymentMethod) => {
				paymentMethods.value.push({...paymentMethod})
			})
		}
	}
})
</script>

<template>
	<UtilDialogCard
		:title
		:icon
		:color="item ? 'accent' : 'primary'"
		@close="emit('close')"
	>
		<v-form ref="form">
			<div class="d-flex flex-column text-body-2 ga-2 pa-2">
				<div
					v-if="item"
					class="align-center d-flex flex-row justify-space-between"
				>
					<v-sheet width="130">
						{{ $t('status') }}:
					</v-sheet>
					<div>
						<v-btn-toggle
							border
							mandatory
							v-model="payload.isActive"
						>

							<v-btn
								size="small"
								text="active"
								color="success"
								:value="true"
							/>
							<v-btn
								size="small"
								text="deactivate"
								color="error"
								:value="false"
							/>
						</v-btn-toggle>
					</div>
				</div>
				<div>
					<v-text-field
						min-width="400"
						reverse
						class="font-weight-bold"
						:rules="[
							v => needInputField(v),
							v => specificSignValid(v)
						]"
						v-model="payload.code"
					>
						<template #prepend>
							<v-sheet
								width="180"
								class="text-body-2"
							>{{ $t('code') }}
							</v-sheet>
						</template>
					</v-text-field>
				</div>
				<div>
					<v-text-field
						min-width="400"
						reverse
						:rules="[
							v => needInputField(v),
						]"
						v-model="payload.color"
					>
						<template #prepend-inner>
							<v-menu>
								<template #activator="{props}">
									<v-btn
										v-bind="props"
										variant="tonal"
										size="small"
										icon="mdi-palette"
										:color="payload.color"
									/>
								</template>
								<template #default>
									<v-sheet
										max-width="400"
										class="pa-2"
									>
										<v-chip-group
											column
											v-model="payload.color"
										>

											<v-chip
												filter
												v-for="color in mainColors()"
												:value="color"
												color="primary"
												variant="flat"
												:base-color="color"
												class="text-capitalize"
											>
												{{ color }}
											</v-chip>
										</v-chip-group>
									</v-sheet>
								</template>
							</v-menu>
						</template>
						<template #prepend>
							<v-sheet
								width="180"
								class="text-body-2"
							>{{ $t('color') }}
							</v-sheet>
						</template>
					</v-text-field>
				</div>
				<h4>{{ $t('payment') }}</h4>
				<v-list
					height="250"
					border
					rounded
					class="pa-0 ma-0 overflow-y-auto"
				>
					<v-list-item class="ma-0 pa-0">
						<v-dialog
							location="auto"
							persistent
							v-model="dialog"
						>
							<template #activator="{props}">
								<v-btn
									v-bind="props"
									class="font-weight-bold"
									variant="tonal"
									block
									height="50"
									text="បន្ថែម"
									append-icon="mdi-plus"
								></v-btn>
							</template>
							<template #default>
								<CustomerGroupPaymentMethod
									@close="dialog=false"
									@add="addToPaymentMethods"
								/>
							</template>
						</v-dialog>
					</v-list-item>
					<v-list-item
						class="ma-0"
						v-for="(p, i) in paymentMethods"
					>
						<template #prepend>
							<b class="pr-3">{{ i + 1 }}.</b>
						</template>
						<template #title>
							<span class="text-body-2">{{ p.walletName }}</span>
						</template>
						<template #subtitle>
							<span class="text-caption font-weight-bold">{{ p.accountName }}</span>
						</template>
						<template #append>
							<UtilImgWithHover
								:src="p.qrcode"
								width="70"
								height="70"
								init-size="180"
							/>
							<v-btn
								size="small"
								variant="text"
								icon="mdi-close"
								color="error"
								@click="paymentMethods.splice(i, 1)"
							/>
						</template>
					</v-list-item>
				</v-list>
			</div>
		</v-form>
		<template #submit>
			<v-btn
				variant="elevated"
				:text="item ? 'update':'create'"
				:append-icon="item ? '$reset' : 'mdi-plus'"
				:loading
				@click="!loading ? submit() : undefined"
			/>
		</template>

	</UtilDialogCard>
</template>

<style scoped>

</style>