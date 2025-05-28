<script
	setup
	lang="ts"
>
const {params} = useRoute();
const {back} = useRouter();
const access = useMenu().checkKey('entry:entry-advance-detail');


const entryId = computed<any>(() => params.id)
const {data, status, refresh} = await useLazyAsyncData(`print-entry-${params.id}`, async () => {
	const [details, info, materials, stones] = await Promise.all([
		useEntry().detail({
			entryId: entryId.value
		}),
		useEntry().findById({
			entryId: entryId.value
		}),
		useEntry().materialNotes({
			entryId: entryId.value
		}),
		useEntry().stoneNotes({
			entryId: entryId.value
		})
	]);
	return {
		details, info, materials, stones
	}
});


</script>

<template>
	<v-sheet
		:height="$vuetify.display.height - 48"
		v-if="params.id"
	>
		
		<div v-if="access">
			<v-toolbar density="compact">
				<template #prepend>
					<v-btn
						prepend-icon="mdi-arrow-left-circle"
						class="font-weight-bold"
						color="primary"
						variant="tonal"
						rounded
						:text="$t('back')"
						@click="back"
					></v-btn>
				</template>
				<template #append>
					<v-btn
						text="refresh"
						@click="refresh"
					/>
				</template>
			</v-toolbar>
			<div
				v-if="status=='pending'"
				class="fill-height d-flex flex-column align-center justify-center"
			>
				<UtilLoading/>
			</div>
			<div
				v-else-if="status=='success'"
				class="d-flex flex-column ga-3 pa-3"
			>
				<div class="border">{{ data?.info }}</div>
				<div class="border">{{ data?.details }}</div>
				<div class="border">{{ data?.materials }}</div>
				<div class="border">{{ data?.stones }}</div>
			</div>
		</div>
		<div
			class="fill-height d-flex flex-column align-center justify-center"
			v-else
		>
			<UtilEmptyAccess/>
		</div>
	</v-sheet>
</template>

<style scoped>

</style>