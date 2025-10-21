<script
	setup
	lang="ts"
>
import {BranchDetail} from "#components";

interface ReturnState {
	enabled: boolean;
	policy: string;
	lastUpdated: string;
}

interface SellState {
	active: boolean;
	discountRate: number;
	lastSaleDate: string | null;
}

interface InvoicePreferences {
	logoUrl: string;
	footerNote: string;
	layout: 'compact' | 'detailed' | 'classic';
	showReturnPolicy: boolean;
	currency: string;
}

interface Contacts {
	email: string;
	phones: string[];
	telegram: string;
}

interface Account {
	name: string;
	logoUrl: string;
}

interface BranchShop {
	id: string;
	active: boolean;
	title: string;
	avatarUrl: string;
	accounts?: Account[];
	address: string;
	returnState: ReturnState;
	sellState: SellState;
	createdAt: Date;
	invoicePreferences: InvoicePreferences;
	description: string;
	contact?: Contacts;
}


const branchShops: BranchShop[] = [
	{
		active: true,
		id: 'BS001',
		title: 'Central Market Branch',
		accounts: [
			{
				name: 'Chhorn Sarun',
				logoUrl: 'https://i.pinimg.com/736x/c6/7c/21/c67c21ab4aff3ac880c121ba1f9b4912.jpg'
			},
			{
				name: 'Lim Chhunly',
				logoUrl: 'https://i.pinimg.com/1200x/8f/85/d1/8f85d19c27888bb913f4caba58760851.jpg'
			},
			{
				name: 'Account Sell',
				logoUrl: 'https://i.pinimg.com/736x/3a/63/e6/3a63e6e6de9a3b18239fbccc6ecd684a.jpg'
			}
		],
		address: '123 Monivong Blvd, Phnom Penh',
		returnState: {
			enabled: true,
			policy: 'Returns accepted within 7 days with receipt',
			lastUpdated: '2025-10-01',
		},
		sellState: {
			active: true,
			discountRate: 0.1,
			lastSaleDate: '2025-10-18',
		},
		createdAt: new Date('2023-04-15T09:30:00'),
		description: 'Main branch located in the heart of the city, specializing in gold and diamond jewelry.',
		avatarUrl: 'https://i.pinimg.com/1200x/6b/d3/c1/6bd3c18991d7d8e3f71f79cede7f792c.jpg',
		invoicePreferences: {
			logoUrl: 'https://example.com/logos/central-market-logo.png',
			footerNote: 'Thank you for shopping with Central Market Branch.',
			layout: 'classic',
			showReturnPolicy: true,
			currency: 'USD',
		},
		contact: {
			email: 'ttl.contact@gmail.com',
			phones: ['+855 85 555 558', '+855 15 582 331'],
			telegram: 'https//:t.me/telegram',
		}
	},
	{
		active: true,
		id: 'BS002',
		title: 'Tuol Kork Branch',
		address: '45 Street 315, Tuol Kork, Phnom Penh',
		returnState: {
			enabled: false,
			policy: 'No returns allowed',
			lastUpdated: '2025-09-15',
		},
		sellState: {
			active: false,
			discountRate: 0,
			lastSaleDate: null,
		},
		createdAt: new Date('2022-11-02T14:45:00'),
		description: 'Smaller branch focused on silver and gemstone accessories. Currently under renovation.',
		avatarUrl: 'https://i.pinimg.com/736x/76/d6/d6/76d6d66150d186dc47c999164b6ef041.jpg',
		invoicePreferences: {
			logoUrl: 'https://example.com/logos/tuol-kork-logo.png',
			footerNote: 'All sales are final. No returns.',
			layout: 'compact',
			showReturnPolicy: false,
			currency: 'KHR',
		},
	},
	{
		active: false,
		id: 'BS003',
		title: 'Aeon Mall Branch',
		address: 'Aeon Mall 1, Sothearos Blvd, Phnom Penh',
		returnState: {
			enabled: true,
			policy: 'Exchange only within 3 days',
			lastUpdated: '2025-10-10',
		},
		sellState: {
			active: true,
			discountRate: 0.05,
			lastSaleDate: '2025-10-19',
		},
		createdAt: new Date('2024-06-21T11:00:00'),
		description: 'High-traffic location with seasonal promotions and exclusive collections.',
		avatarUrl: '',
		invoicePreferences: {
			logoUrl: 'https://example.com/logos/aeon-mall-logo.png',
			footerNote: 'Visit us again for exclusive mall offers!',
			layout: 'detailed',
			showReturnPolicy: true,
			currency: 'USD',
		},
	},
];

const headers = computed(() => {
	return [
		{
			title: $t('title'),
			key: 'id',
			sortable: false,

		},
		{
			title: $t('LOGO'),
			key: 'avatarUrl',
			sortable: false,
		},
		{
			title: $t('address'),
			key: 'address',
			sortable: false,
			align: 'center',
		},
		{
			title: $t('description'),
			key: 'description',
			sortable: false,
			align: 'center',
		},
		{
			title: $t('contact'),
			key: 'contact',
			sortable: false,
			align: 'center',
		},
		{
			title: $t('accounts'),
			key: 'accounts',
			sortable: false,
			align: 'end',
			maxWidth: '300px'
		}
	]
})

const loading = ref(false);
const fetchData = async () => {
	loading.value = true;
	setTimeout(() => {
		loading.value = false
	}, 1500)
}

const fullScreen = ref(false);
const dialog = ref(false);
const component = shallowRef()
const bind = shallowRef({
	prop: {},
	event: {}
})


const onRows = (a, b) => {
	component.value = BranchDetail;
	bind.value = {
		prop: {
			item: b.item
		},
		event: {
			close
		}
	}
	fullScreen.value = false;
	dialog.value = true;
}
const close = () => {
	component.value = null;
	dialog.value = false;
	fullScreen.value = false;
}
onMounted(() => {
	fetchData()
})
</script>

<template>
	<div class="d-flex flex-row justify-space-between align-center pa-2 font-weight-light text-uppercase">
		<h4>{{ $t('branchShop') }}</h4>
		<v-btn :text="$t('add')"/>
	</div>
	<v-divider/>
	<v-data-table-virtual
		:loading
		hover
		:headers
		:items="branchShops"
		@click:row="onRows"
	>
		<template #loading>
			<UtilLoading/>
		</template>
		<template #item.id="{item}">
			<div class="d-flex flex-column align-start ga-1 py-2">
				<v-badge
					floating
					:model-value="!item.active"
					color="error"
					content="បិទ"
				>
					<pre class="font-weight-bold">{{ item.title }}</pre>
				</v-badge>
				<div class="text-medium-emphasis">{{ item.id }}</div>
			</div>
		</template>
		<template #item.avatarUrl="{value}">
			<v-avatar
				size="70"
				:image="value"
			/>
		</template>
		<template #item.address="{value}">
			<div class="d-flex justify-center">
				<v-card
					width="350"
					class="pa-1 text-start"
					border
					rounded
					min-height="50"
				>
					{{ value }}
				</v-card>
			</div>
		</template>
		<template #item.description="{value}">
			<div class="d-flex justify-center">
				<v-card
					width="350"
					class="pa-1 text-start"
					border
					rounded
					min-height="50"
				>
					{{ value }}
				</v-card>
			</div>
		</template>

		<template #header.contact="{column}">
			<div class="d-flex flex-row ga-1 justify-center">
				<v-icon icon="mdi-card-account-mail"/>
				<span>{{ column.title }}</span>
			</div>
		</template>

		<template #item.contact="{item}">
			<v-list
				v-if="item.contact"
				density="compact"
				lines="one"
				class="pa-0 ma-0"
			>
				<v-list-item v-for="[key, value] in Object.entries(item.contact)">
					<template #prepend>
						<b class="text-uppercase">{{ key }}</b>:
					</template>
					<template #append>
						<span v-if="typeof value === 'object'">
							<template v-for="p in value">
								<div>{{ p }}</div>
							</template>
						</span>
						<span v-if="typeof value === 'string'">
							{{ value }}
						</span>
					</template>
				</v-list-item>
			</v-list>
		</template>
		<template #header.accounts="{column}">
			<div class="font-weight-bold d-flex flex-row ga-1 justify-center">
				<v-icon icon="mdi-account-key"/>
				<span>{{ column.title }}</span>
			</div>
		</template>
		<template #item.accounts="{value}">
			<v-chip-group
				column
				align="end"
			>
				<v-chip
					base-color="primary"
					label
					variant="tonal"
					class="font-weight-bold"
					v-for="account in value"
					:text="account.name.toUpperCase()"
					:prepend-avatar="account.logoUrl"
				/>
			</v-chip-group>
		</template>
	</v-data-table-virtual>
	<v-dialog
		v-model:fullscreen="fullScreen"
		v-model="dialog"
		persistent
	>
		<component
			:is="component"
			v-bind="bind.prop"
			v-on="bind.event"
		/>
	</v-dialog>
</template>

<style scoped>

</style>