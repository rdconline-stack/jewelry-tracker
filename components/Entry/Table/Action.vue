<script
	setup
	lang="ts"
>

import type {ActionEntry} from "~/types/action";

const props = withDefaults(defineProps<{
	icon?: string,
	item: any,
	actions: ActionEntry<any>[],
}>(), {
	icon: 'mdi-more'
});

</script>

<template>
	<v-menu location="left">
		<template #activator="{props}">
			<v-btn
				block
				:icon
				variant="text"
				v-bind="props"
			></v-btn>
		</template>
		<template #default>
			<LogicEntryCategory
				:id="item.categoryId"
				#="{entry}"
			>
				<v-list
					v-if="actions.length > 0"
					class="pa-0"
				>
					<!--					<v-card>-->
					<!--						<div>{{ item.isStatement }}</div>-->
					<!--						{{ !(entry.isRecyclable || entry.stage.toLowerCase() === 'setting' || item.isStatement) }}-->
					<!--					</v-card>-->
					<slot name="top"></slot>
					<template v-for="action in actions">
						<v-list-item
							:class="['text-body-2 font-weight-bold', action.color ? `text-${action.color}` : '']"
							:disabled="action.disable(item, entry)"
							v-show="action.enable(item, entry)"
							@click="action.onChange(item)"
						>
							<template #prepend>
								{{ action.title }}
							</template>
							<template #append>
								<v-icon :icon="action.icon"/>
							</template>
						</v-list-item>
						<v-divider></v-divider>
					</template>
					<slot name="bottom"></slot>
				</v-list>
			</LogicEntryCategory>
		</template>
	</v-menu>
</template>

<style scoped>

</style>