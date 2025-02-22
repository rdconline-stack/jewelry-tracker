<script
	setup
	lang="ts"
>
withDefaults(defineProps<{
	position: 'menu' | 'toolbar'
}>(), {
	position: 'menu',
})

const notify = useState<any>('notify');
const menus = await useMenu().update();
const childKeys = useState<any[]>('childKeys')

const childrenFeatures = (childrenRoutes: any[]) => {
	return childrenRoutes.filter((item: any) => childKeys.value.includes(item.viewKey))
}

onMounted(() => {
	useNotify().list();
})

</script>

<template>
	<v-sheet
		v-if="position == 'menu'"
		max-width="1200"
		class="d-flex flex-wrap mx-auto ga-5 pa-5"
	>
		<!--<editor-fold desc="Back To GOLD V2.0">-->
		<v-card
			width="300"
			height="200"
			color="blue-darken-3"
			class="d-flex align-center justify-center"
			:href="useRuntimeConfig().public.mainAppLink"
		>
			<v-card-text class="py-0">
				<v-row align="center">
					<v-col class="text-h6">
						{{ $t('backToMainSystem') }}
					</v-col>
					
					<v-col class="text-right">
						<v-icon
							icon="mdi-home"
							size="88"
						></v-icon>
					</v-col>
				</v-row>
			</v-card-text>
		</v-card>
		<!--</editor-fold>-->
		
		<template v-for="link in menus">
			<v-card
				v-if="(link.children || []).length === 0"
				v-show="false"
				width="300"
				height="200"
				class="d-flex align-center justify-center"
				:color="link.devOnly?'error':'primary'"
				:to="link.link"
			>
				<v-card-text
					class="py-0"
				>
					<v-row align="center">
						<v-col
							class="text-h6"
						>
							{{ link.title }} {{ link.children?.length }}
						</v-col>
						
						<v-col class="text-right">
							<v-badge
								color="error"
								:content="notify ? notify[link.notify] : 0"
								:model-value="!!(notify && notify[link.notify])"
								floating
								offset-x="15"
								bordered
							>
								<v-icon
									:icon="link.icon"
									size="88"
								></v-icon>
							</v-badge>
						</v-col>
					</v-row>
				</v-card-text>
			</v-card>
			<v-menu
				open-on-click
				v-else
			>
				<template v-slot:activator="{ props }">
					<v-btn
						v-bind="props"
						width="300"
						height="200"
						color="primary"
						class="d-flex align-center justify-center"
					>
						<v-card-text class="py-0">
							<v-row align="center">
								<v-col class="text-h6">
									{{ link.title }}
								</v-col>
								
								<v-col class="text-right">
									<v-badge
										color="error"
										:content="notify ? notify[link.notify] : 0"
										:model-value="!!(notify && notify[link.notify])"
										floating
										offset-x="15"
										bordered
									>
										<v-icon
											:icon="link.icon"
											size="88"
										></v-icon>
									</v-badge>
								</v-col>
							</v-row>
						</v-card-text>
					</v-btn>
					<!-- <v-btn variant="text" v-bind="props" :prepend-icon="icon" append-icon="mdi-menu-down">
						<v-badge color="error" :content="totalNotify" :model-value="(totalNotify > 0)" floating
							bordered>
							<span>{{ title }}</span> {{ devOnly ? '(dev)' : '' }}
						</v-badge>
					</v-btn> -->
				</template>
				
				<v-list>
					<v-list-item
						v-for="(item, index) in <any[]>childrenFeatures(link.children)"
						:value="item.link"
						:key="index"
						:to="item.link"
						:class="item.devOnly ? 'text-error':'text-primary'"
						v-show="!(item.devOnly && useRuntimeConfig().public.ENV == 'prod')"
					>
						<template #prepend>
							<v-icon :icon="item.icon"/>
						</template>
						<v-list-item-title>{{ item.title }}
						</v-list-item-title>
						<template #append>
							<v-chip
								v-if="!!(notify && notify[item.notify])"
								density="comfortable"
								color="red"
							>
								{{ notify ? notify[item.notify] : 0 }}
							</v-chip>
						</template>
					</v-list-item>
				</v-list>
			</v-menu>
		</template>
	</v-sheet>
	<div
		class="d-flex flex-row ga-1"
		v-if="position == 'toolbar'"
	>
		<template v-for="menu in menus">
			<v-btn
				v-if="(menu.children || []).length == 0"
				variant="text"
				:prepend-icon="menu.icon"
				:to="menu.link"
			>
				<v-badge
					color="error"
					:content="notify ? notify[menu.notify] : 0"
					:model-value="!!(notify && notify[menu.notify])"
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
							:content="notify ? notify[menu.notify] : 0"
							:model-value="!!(notify && notify[menu.notify])"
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
								v-if="!!(notify && notify[item.notify])"
								density="comfortable"
								color="red"
							>
								{{ notify ? notify[item.notify] : 0 }}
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