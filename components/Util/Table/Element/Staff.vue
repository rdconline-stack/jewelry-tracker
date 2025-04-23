<script
	setup
	lang="ts"
>
const prop = withDefaults(defineProps<{
	minWidth?: number | string;
	maxWidth?: number | string;
	ids: number[];
}>(), {
	minWidth: 120,
	maxWidth: 'auto',
})
</script>

<template>
	<v-sheet
		rounded="xl"
		border="dashed thin"
		:min-width="minWidth"
		:max-width="maxWidth"
		class="pa-1"
		v-if="ids?.length > 0"
	>
		<div
			class="d-flex flex-row align-center "
		>
			<template
				v-for="jewelerId in ids"
				:key="jewelerId"
			>
				<LogicStaff
					v-if="ids.length > 0"
					:id="jewelerId"
					#default="{avatarUrl, fullName}"
				>
					<v-avatar
						class="border"
						v-tooltip="fullName"
						style="margin-right: -15px"
						:image="avatarUrl"
					>
						<UtilImage
							v-if="avatarUrl"
							:src="avatarUrl"
						/>
						<v-icon
							icon="mdi-account"
							v-if="!avatarUrl"
						/>
					</v-avatar>
				</LogicStaff>
			</template>
		</div>
	
	</v-sheet>
</template>

<style scoped>

</style>