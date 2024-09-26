<script
	setup
	lang="ts"
>
withDefaults(defineProps<{
	placeholder?: string;
	jewellerIds: number[]
}>(), {
	placeholder: $t('notSetYet') + $t('jeweler')
})
</script>

<template>
	<v-sheet
		rounded
		border="dashed thin"
		min-width="120"
		max-width="180"
		:class="['pa-1']"
	>
		<div
			class="d-flex flex-row align-center "
			v-if="jewellerIds?.length > 0"
		>
			<template
				v-for="jewelerId in jewellerIds"
				:key="jewelerId"
			>
				<LogicStaff
					v-if="jewellerIds.length > 0"
					:id="jewelerId"
					#default="{avatarUrl, fullName}"
				>
					<v-avatar
						size="38"
						class="border"
						v-tooltip="fullName"
						style="margin-right: -10px"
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
		<div
			v-else
			class="py-2 text-start text-error"
		>
			{{ placeholder }}
		</div>
	</v-sheet>
</template>

<style scoped>

</style>