<script
	setup
	lang="ts"
>
const accessPage = useMenu().checkKey('menu_payment:pos');
const materialMap = useState<any>('materialMap', () => {
	return {}
});
</script>

<template>
	<div v-if="accessPage">
		<PaymentComponent #default="{exchanges, refreshInit}">
			<div class="d-flex flex-row ga-2 pa-2">
				<div class="flex-fill"></div>
				<v-sheet
					min-width="800"
					max-width="800"
					elevation="5"
					class="text-body-2"
					:height="$vuetify.display.height - 64"
				>
					<div class="d-flex flex-row align-center justify-end">
						<template
							v-for="e in exchanges"
							:key="e.code"
						>
							<div
								class="mr-1"
							>
								<b>{{ e.code }}</b>({{ e.name }}):
								<v-chip
									size="small"
									variant="elevated"
									:color="materialMap[e.code]?.color"
								>{{ formatNum(e.ask) }}
								</v-chip>
							</div>
						</template>
						<v-btn
							variant="text"
							icon="$reset"
							@click="refreshInit"
						/>
					</div>

					<v-divider/>
				</v-sheet>
			</div>
		</PaymentComponent>
	</div>
	<v-sheet
		v-else
		:height="$vuetify.display.height - 50"
	>
		<UtilEmptyAccess/>
	</v-sheet>
</template>

<style scoped>

</style>