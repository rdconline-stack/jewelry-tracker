<script
	setup
	lang="ts"
>

const prop = defineProps<{
	item: any
}>();
const emit = defineEmits<{
	(e: 'close', res?: any): void
}>()

const loading = ref(false);
const holders = ref<any[]>([])
const submitData = ref({
	jewelryId: prop.item.id,
	users: []
})
const loadingSubmit = ref(false);


const fetchHolder = async () => {
	loading.value = true;
	try {
		const data = await useUser().list(true);
		if (data.value) holders.value = data.value
			.filter(item => item.isActive)
			.map(item => ({...item, stock: randomNumber(1, 7000)}));
	} catch (e) {
		console.error(e);
	} finally {
		loading.value = false;
	}
};
const sellers = ref<any[]>([]);
const fetchSeller = async () => {
	loading.value = true;
	try {
		const data = await useJewelry().listSellerById(prop.item.id);
		if (data.value) sellers.value = data.value
	} catch (e) {
		console.error(e);
	} finally {
		loading.value = false;
	}
};
const onSubmit = async () => {
	submitData.value.users = submitData.value.users.map(user => ({
		userId: user.id,
		fullName: user.fullName,
		avatarUrl: user.avatarUrl
	}))
	loadingSubmit.value = true;
	try {
		if (submitData.value.jewelryId) {
			const res = await useJewelry().setSeller(submitData.value);
			if (res) emit('close', res);
		}
	} catch (err) {
		console.error(err);
	} finally {
		loadingSubmit.value = false;
	}
}
onMounted(() => {
	fetchHolder();
})
</script>

<template>
	<UtilDialogCard
		icon="check-decagram"
		title="គ្រឿងត្រួតពិនិត្យបញ្ចប់"
		class-header="bg-blue"
		class-name="pa-2"
		@close="emit('close')"
	>
		<v-row
			dense
		>
			<v-col>
				<div class="d-flex flex-row justify-center text-body-2 py-2 font-weight-bold">
					<v-icon icon="mdi-transit-connection"/>
					<span class="text-decoration-underline">{{
							$t('record') + $t('jw')
						}}</span>
				</div>
				<EntryUtilDetailHistory
					:jewelry-id="item.id"
					:show="true"
				/>
			</v-col>
			<v-col>
				<div class="d-flex flex-row justify-center text-body-2 py-2 font-weight-bold text-accent">
					<v-icon icon="mdi-export"/>
					<span>{{
							$t('assign') + $t('seller')
						}}</span>
				</div>
				<v-sheet
					v-if="loading"
					rounded
					width="400"
					height="690"
					border
					lines="two"
					class="ma-0 pa-0"
				>
					<UtilLoading/>
				</v-sheet>
				<v-list
					v-else
					rounded
					width="400"
					height="690"
					border
					lines="two"
					class="ma-0 pa-0"
					select-strategy="multiple"
					color="success"
					v-model:selected="submitData.users"
				>
					<template v-if="holders.length > 0">
						<v-list-item
							v-for="(holder, index) in holders"
							:class="{'border-b': index + 1 < holders.length}"
							:value="holder"
						>
							<template #prepend="{isActive}">
								<v-avatar
									:size="isActive ? 40:35"
									variant="tonal"
									:image="holder.avatarUrl ? useImageUrl(holder.avatarUrl, 120, 120):  undefined"
									:icon="holder.avatarUrl ? undefined : 'mdi-account-circle-outline'"
								/>
							</template>
							<template #title="{isActive}">
								{{ isActive }}
								<span
									class="text-body-2"
									:class="{'font-weight-bold':isActive}"
								>{{ holder?.fullName }}</span>
							</template>
							<template #append="{isActive}">
								<v-icon
									v-if="isActive"
									color="accent"
									icon="mdi-checkbox-marked-circle-outline"
								/>
							</template>
						</v-list-item>
					</template>
					<template v-else>
						<UtilEmptyList/>
					</template>
				</v-list>
			</v-col>
		</v-row>
		<template #submit>
			<JewelryUtilSellerAssign
				type="full"
				v-model="submitData.users"
			/>
			<v-btn
				variant="elevated"
				color="primary"
				:loading="loadingSubmit"
				@click="loadingSubmit ? undefined : onSubmit()"
			>submit
			</v-btn>
		</template>
	</UtilDialogCard>
</template>

<style scoped>

</style>