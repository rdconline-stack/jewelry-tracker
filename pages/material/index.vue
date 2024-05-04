<script setup lang="ts">

definePageMeta({
	middleware: "protected"
});
const accounts = ref<any[] | null>();
const loading = ref(false);
const excludeIds = ref<any[]>();
const getHolder = async () => {
	loading.value = true;
	const data: any = await useMaterial().listHolder();
	accounts.value = data.value
	if (accounts.value && accounts.value.length > 0) {
		excludeIds.value = accounts?.value.map(item => item.userId)
	}
	console.log('holder', excludeIds.value)
	loading.value = false;
}
const selectUser = async (event: any) => {
 await onCreateHolder(event)
}
const onCreateHolder = async (userId: number) => {
	const res = await useMaterial().upsertHolder({
		userId: userId, isActive: true
	});
	if (res){
	  await getHolder()
	}
}
onMounted(async () => {
	await getHolder();
})
</script>

<template>
	<div class="ma-4 text-body-1 font-weight-bold">{{ $t('stockHolder') + ' ' + $t('material') }}</div>
	<v-sheet
		border
		class="d-flex flex-wrap align-content-start align-baseline align-start ga-2 pa-2"
		:height="$vuetify.display.height - 105"
	>
		<template v-if="accounts && accounts.length === 0 && !loading">
			<UtilEmpty
				:title="$t('noData')"
			/>
		</template>
		<v-card
			v-for="item in accounts"
			:key="item.id"
			:to="`/material/${item.id}`"
			border
			width="250"
			max-height="80"
		>
			<template #prepend>
				<div class="font-weight-bold text-body-2">
					{{ item.firstname }} {{ item.lastname }}
				</div>
			</template>
			<template #append>
				<v-avatar
					rounded="0"
					size="60"
				>
					<v-img :src="item.coverbackground"></v-img>
				</v-avatar>
			</template>
		</v-card>
		<UtilPickUser
			variant="single"
			:label="$t('add') + ' ' + $t('stockHolder')"
			:exclude-ids="excludeIds"
			@selected="selectUser"
		>
			<template #default="{active}">
				<v-card
					border
					elevation="0"
					class="border-dashed bg-light-blue-lighten-5 border-success border-md d-flex ga-2 align-center justify-center cursor-grabbing"
					width="250"
					height="80"
					@click="active"
				>
					<v-icon>mdi-account-plus-outline</v-icon>
					<span class="text-body-2">{{ $t('add') + ' ' + $t('stockHolder') }}</span>
				</v-card>
			</template>
		</UtilPickUser>
	</v-sheet>
</template>

<style scoped>

</style>