<script
	setup
	lang="ts"
>
import {mainColors} from "#imports";

interface PaymentMethod {
	qrcode: string,
	walletName: string,
	accountName: string
}

const props = defineProps<{
	item?: any
}>()
const emit = defineEmits<{
	(e: 'close', item?: any): void
}>()
const title = props.item ? 'updateGroupInformation' : 'createNewGroup';
const icon = props.item ? 'update' : 'plus';

const loading = ref(false);
const form = ref();
const payload = ref({
	id: null,
	color: null,
	code: null,

	paymentMethods: []
})
const submit = async () => {
	const {valid} = await form.value.validate();
	if (valid) {
		jsonLog(payload.value)
	}
}
onMounted(() => {
	if (props.item) {
		Object.keys(payload.value).forEach((key) => {
			payload.value[key] = props.item[key];
		})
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
				<v-list>
					<v-list-item v-for="p in (<PaymentMethod[]>payload.paymentMethods)">
						{{ p }}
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