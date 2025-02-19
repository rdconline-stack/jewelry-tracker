<script
	setup
	lang="ts"
>
const notifiables = useState<any>('notify');
const menus = await useMenu().update();
const totalNotify = (children: any[]) => {
	if (children?.length && notifiables.value) {
		return children.reduce((acc, next) => acc + (notifiables.value[next.notify] || 0), 0);
	}
	return 0;
}

const childKeys = useState<any[]>('childKeys')

const childrenFeatures = (childrenRoutes: any[]) => {
	return childrenRoutes.filter((item: any) => childKeys.value.includes(item.viewKey))
}

</script>

<template>
	<div class="d-flex flex-row ga-1">
		<template v-for="menu in menus">
			<v-btn
				v-if="(menu.children || []).length == 0"
				variant="text"
				:prepend-icon="menu.icon"
				:to="menu.link"
			>
				<v-badge
					color="error"
					:content="notifiables ? notifiables[(notify)] : 0"
					:model-value="!!(notifiables && notifiables[notify])"
					floating
					bordered
				>
					<span>{{ menu.title }}</span> {{ menu.devOnly ? '(D)' : '' }}
				</v-badge>
			
			</v-btn>
			<v-menu
				open-on-hover
				v-else
			>
				<template v-slot:activator="{ props }">
					<v-btn
						v-bind="props"
						variant="text"
						:prepend-icon="menu.icon"
						append-icon="mdi-menu-down"
					>
						<v-badge
							color="error"
							:content="totalNotify(menu.children)"
							:model-value="totalNotify(menu.children) > 0"
							floating
							bordered
						>
							<span>{{ menu.title }}</span> {{ menu.devOnly ? '(dev)' : '' }}
						</v-badge>
					</v-btn>
				</template>
				
				<v-list>
					<v-list-item
						v-for="(item, index) in childrenFeatures(menu.children)"
						:value="item.link"
						:key="index"
						:to="item.link"
						class="text-primary"
						v-show="!(item.devOnly && useRuntimeConfig().public.ENV == 'prod')"
					>
						<template #prepend>
							<v-icon :icon="item.icon"/>
						</template>
						<v-list-item-title>{{ item.title }}</v-list-item-title>
						<template #append>
							<v-chip
								v-if="!!(notifiables && notifiables[item.notify])"
								density="comfortable"
								color="red"
							>
								{{ notifiables ? notifiables[(item.notify)] : 0 }}
							</v-chip>
						</template>
					</v-list-item>
				</v-list>
			</v-menu>
		</template>
	</div>
</template>

<style scoped>

</style>