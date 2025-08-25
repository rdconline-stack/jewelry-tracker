<script
	setup
	lang="ts"
>

const prop = defineProps<{
	item: any
}>();
const loading = ref(false);
const holders = ref<any[]>([])
const selectedHolder = ref([]);
const submitData = ref({
	id: prop.item.id,
	userId: null,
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

const onSubmit = async () => {
	if (selectedHolder.value.length > 0) {
		submitData.value.userId = selectedHolder.value[0]
	} else {
		submitData.value.userId = null
	}
	loadingSubmit.value = true;
	setTimeout(() => {
		loadingSubmit.value = false;
	}, 1200)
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
				<div class="d-flex flex-row justify-center text-body-2 py-2 font-weight-bold">
					<v-icon icon="mdi-export"/>
					<span class="text-decoration-underline">{{
							$t('assign') + $t('stockholder')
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
					select-strategy="single-independent"
					color="success"
					v-model:selected="selectedHolder"
				>
					<template v-if="holders.length > 0">
						<v-list-item
							v-for="(holder, index) in holders"
							:class="{'border-b': index + 1 < holders.length}"
							:value="holder.id"
						>
							<template #prepend>
								<v-avatar
									variant="tonal"
									:image="holder.avatarUrl ? useImageUrl(holder.avatarUrl, 120, 120):  undefined"
									:icon="holder.avatarUrl ? undefined : 'mdi-account-circle-outline'"
								/>
							</template>
							<template #title>
								<span class="text-body-2">{{ holder?.fullName }}</span>
							</template>
							<template #append="{isActive}">
								<v-chip
									v-if="isActive"
									variant="elevated"
									color="accent"
									size="small"
								>+{{ formatNum(item.updatedWeight) }}
								</v-chip>
								<v-chip
									variant="text"
									size="small"
								>{{
										formatNum(holder?.stock)
									}}
								</v-chip>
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
			<v-btn
				@click="onSubmit"
				:loading="loadingSubmit"
			>submit
			</v-btn>
		</template>
	</UtilDialogCard>
</template>

<style scoped>

</style>