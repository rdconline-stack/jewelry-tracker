<script setup lang="ts" generic="T">
import type {GroupAction} from "~/types/action";

interface Props {
	lists?: GroupAction<T | undefined>[];
	item?: T
}

const prop = defineProps<Props>();

const actions = computed(() => {
	if (prop?.lists) {
		let lists: GroupAction<T>[] = prop.lists;
		lists = lists.filter(m => !(m.devOnly && useRuntimeConfig().public.ENV === 'prod'))
		lists = lists.map((l: GroupAction<T | undefined>) => {
				return {
					...l,
					disabled: (l.disable ? l.disable(prop.item) : false),
					showing: (l.show ? l.show(prop.item) : false),
					covering: (l.cover ? l.cover(prop.item) : false),
					onChange: (l.onChange ? l.onChange : (item: any) => {
					}),
				}
			}
		)
		return lists;
	}
})
</script>

} )

<template>
	<v-menu location="left">
		<template #activator="{props}">
			<v-btn
				icon="mdi-more"
				variant="text"
				v-bind="props"
			></v-btn>
		</template>
		<template #default>
			<v-list
				class="pa-0"
				density="comfortable"
			>
				<slot name="top"></slot>
				<template v-for="action in actions">
					<v-list-item
						class="text-body-2 font-weight-bold border-b"
						:class="`text-${action?.color}`"
						v-show="!action.covering"
						:disabled="action.disabled"
						@click="action.onChange(item)"
					>
						<template #prepend>
							{{ action.title }}
						</template>
						<template #append>
							<v-icon>{{ action.icon }}</v-icon>
						</template>
					</v-list-item>
				</template>
				<slot name="bottom"></slot>
			</v-list>
		</template>
	</v-menu>
</template>

<style scoped>

</style>