<script
	setup
	lang="ts"
>
import {needInputField, phoneRule, specificSignValid} from "~/utils/validate-form";

const props = defineProps<{
	customer?: any
}>();
const emit = defineEmits<{
	(e: 'close', res?: any): void
}>()
const title = props.customer ? $t('updateCustomerInformation') : $t('createNewCustomer');
const icon = props.customer ? 'update' : 'plus';

const groups = computed(() => {
	const state = useState<any[]>('customerGroups', () => {
		return []
	})
	return Array.from(state.value).filter(g => g.isActive) ?? []
});


const form = ref<any>();
const payload = ref<any>({
	id: null,
	avatarUrl: null,
	name: null,
	group: null,
	address: null,
	phone: null,
});
const loading = ref(false);
const submit = async () => {
	const {valid} = await form.value.validate();
	if (valid) {
		loading.value = true;
		let res = null
		if (!props.customer && payload.value.id == null) {
			res = await useCustomer().createCustomer(payload.value)
		} else {
			res = await useCustomer().updateInfo(payload.value)
		}
		if (res) emit('close', res);
		loading.value = false;
	}
}
onMounted(() => {
	if (props.customer) {
		Object.keys(payload.value).forEach((key) => {
			payload.value[key] = props.customer[key];
		})
	}
})
</script>

<template>
	<UtilDialogCard
		:title
		:icon
		@close="emit('close')"
	>
		<v-form ref="form">
			<div class="d-flex flex-column ga-3 pa-2 text-body-2">
				<div class="d-flex flex-row align-center justify-space-between">
					<pre>រូបស្តុក</pre>
					<UtilViewUpload
						:width="140"
						:height="140"
						:crop="true"
						:init-view="useImageUrl(payload.avatarUrl)"
						:avatar-crop="true"
						@uploaded="args => {
                             payload.avatarUrl = args
                        }"
					/>
				</div>
				<div class="d-flex flex-row align-center justify-space-between ga-2">
					<div>
						<v-select
							min-width="180"
							item-title="code"
							item-value="code"
							hide-selected
							:items="groups"
							:label="$t('group')"
							v-model="payload.group"
							:rules="[
								v=> needInputField(v)
							]"
						>
							<template #selection="{item}">
								<div
									class="text-body-2"
									:class="`font-weight-bold text-${item.raw.color}`"
								>{{ item.title }}
								</div>
							</template>
							<template #item="{props, item}">
								<v-hover #default="{props:hover, isHovering}">
									<v-list-item v-bind="{...props, ...hover}">
										<template #title>
											<div
												class="text-body-2"
												:class="[`text-${item.raw.color}`, {'font-weight-bold  text-decoration-underline': isHovering}]"
											>{{ item.title }}
											</div>
										</template>
									</v-list-item>
								</v-hover>
							</template>
						</v-select>
					</div>
					<div>
						<v-text-field
							min-width="200"
							:label="$t('customerName')"
							:rules="[
								v => needInputField(v),
								v => specificSignValid(v)
							]"
							v-model="payload.name"
						>

						</v-text-field>
					</div>
				</div>
				<v-text-field
					:label="$t('phone')"
					v-model="payload.phone"
					:rules="[
						v=> phoneRule(v)
					]"
				></v-text-field>
				<v-textarea
					:label="$t('address')"
					rows="3"
					hide-details
					v-model="payload.address"
				></v-textarea>
			</div>
		</v-form>
		<template #submit>
			<v-btn
				variant="elevated"
				:text="customer ? 'update':'create'"
				:append-icon="customer ? '$reset' : 'mdi-plus'"
				:loading
				@click="!loading ? submit() : undefined"
			/>
		</template>
	</UtilDialogCard>
</template>

<style scoped>

</style>