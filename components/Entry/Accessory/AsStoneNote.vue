<script setup lang="ts">
import EntryFormAddStoneNote from "~/components/Entry/Form/AddStoneNote.vue"
import UtilAskToDelete from "~/components/Util/AskToDelete.vue"
import {useSum} from "@vueuse/math";

const item = inject<any>('item')
const color = inject<any>('colors');
const dialog = ref(false);
const stoneMap = useState<any>('stoneMap')
const items = ref<any[]>([]);
const entryDetails = ref<any[]>([]);
const loading = ref(false);
const detailPanel = ref<number[]>([]);
const activeComponent = shallowRef();
const selectedItem = ref<any>(null);
const eventAndProp = shallowRef<any>({
	prop: {},
	event: {}
})
const onDialog = (isRemaining: boolean, selectItem = null) => {
	eventAndProp.value = {
		prop: {
			isRemaining: isRemaining,
            selectedItem: selectItem
		},
		event: {
			close: closeDialog
		}
	}
	activeComponent.value = EntryFormAddStoneNote
	dialog.value = true;
}
const closeDialog = (event: any) => {
	if (event) {
		getStoneEntry();
	}
	dialog.value = false;

}
const getEntryDetails = async () => {
	loading.value = true;
	const fetchItem = await useEntry().detail({entryId: item.id});
	if (fetchItem) {
		entryDetails.value = fetchItem
	}
	loading.value = false;
};
const getStoneEntry = async () => {
	loading.value = true;
	const fetchItem = await useEntry().stoneNotes({entryId: item.id});
	if (fetchItem) {
		items.value = fetchItem;
        // SETUP jewelry stone data
        entryDetails.value.forEach(edt => {
            edt.stones = items.value.filter(it => edt.jewelryId === it.jewelryId);
            edt.weightStoneAdded = useSum(edt.stones.filter((st: any) => !st.isRemaining).map((st: any) => st.weight)).value;
            edt.weightStoneRemains = useSum(edt.stones.filter((st: any) => st.isRemaining).map((st: any) => st.weight)).value;
        })
	}
	loading.value = false;
};
const cancelItem = (item: any) => {
	selectedItem.value = item;
	eventAndProp.value = {
		prop: {
			text: `${$t('areYouSure')} ${$t('delete')}?`,
			icon: 'mdi-alert-octagon-outline',
			type: 'warning'
		},
		event: {
			confirm: onDelete,
			disprove: closeDialog,
		}
	};
	activeComponent.value = UtilAskToDelete;
	dialog.value = true
}
const onDelete = async () => {
	if (selectedItem.value) {
		const res = await useEntry().upsertStone({id: selectedItem.value.id, isDeleted: true});
		if (res) {
			await getStoneEntry();
		}
		dialog.value = false;
	}

}
onMounted(async () => {
	await getEntryDetails();
	await getStoneEntry();
})
</script>

<template>
	<v-divider></v-divider>
	<v-list height="500" class="pa-0 overflow-y-auto">
		<v-overlay
			:model-value="loading"
			contained
		>
			<v-skeleton-loader
				width="850"
				height="68"
				type="list-item-two-line@2"
			>
			</v-skeleton-loader>
		</v-overlay>
        <v-expansion-panels
            v-model="detailPanel"
            multiple
        >
            <v-expansion-panel v-for="edt in entryDetails">
                <v-expansion-panel-title>
                    <div class="d-flex align-center ga-5 justify-space-between">
                        <UtilImage :src="edt.avatarUrl" />
                        <div class="d-flex flex-column ga-2">
                            <b>{{edt.jewelryCode}}</b>
                            <span>{{edt.grade}}</span>
                            <span>{{edt.size}}</span>
                        </div>
                        <div class="pl-5 d-flex flex-column ga-2">
                            <span>{{$t('weightInit')}} <b class="text-primary">{{edt.weightInit}}</b></span>
                            <span>{{$t('add')}} <b :class="`text-${color.addStone}`">+{{ edt.weightStoneAdded }}</b></span>
                            <span>{{$t('remain')}} <b :class="`text-${color.remainStone}`" ><span v-if="edt.weightStoneRemains">-</span>{{edt.weightStoneRemains}}</b></span>
                        </div>
                    </div>
                </v-expansion-panel-title>
                <v-divider></v-divider>
                <v-expansion-panel-text>
                    <v-list-item class="pa-0 d-flex justify-end">
                        <v-btn
                            :text="$t('add')"
                            variant="tonal"
                            append-icon="mdi-arrow-right-box"
                            :color="color.addStone"
                            @click="onDialog(false)"
                        ></v-btn>
<!--                        <v-row dense class="pa-2">-->
<!--                            <v-col>-->
<!--                                <v-btn-->
<!--                                    block-->
<!--                                    :text="$t('add')"-->
<!--                                    size="large"-->
<!--                                    variant="tonal"-->
<!--                                    append-icon="mdi-arrow-right-box"-->
<!--                                    :color="color.addStone"-->
<!--                                    @click="onDialog(false)"-->
<!--                                ></v-btn>-->
<!--                            </v-col>-->
<!--                            <v-col>-->
<!--                                <v-btn-->
<!--                                    block-->
<!--                                    size="large"-->
<!--                                    :text="$t('return')"-->
<!--                                    variant="tonal"-->
<!--                                    :color="color.remainStone"-->
<!--                                    append-icon="mdi-arrow-left-box"-->
<!--                                    @click="onDialog(true)"-->
<!--                                ></v-btn>-->
<!--                            </v-col>-->
<!--                        </v-row>-->
                    </v-list-item>
                    <template v-if="!edt.stones?.length && !loading">
                        <div>
                            <UtilEmpty
                                :title="$t('noData')"
                                :size="100"
                            />
                        </div>
                    </template>
                    <template v-if="edt.stones?.length" v-for="(st, i) in edt.stones">
                        <v-list-item class="text-body-2">
                            <template #default>
                                <div class="d-flex text-body-2 flex-row align-center justify-space-between">
                                    <v-sheet width="20">{{ i + 1 }}-</v-sheet>
                                    <UtilImage
                                        :src="st.photoUrl"
                                        :dialog="true"
                                        :cover="true"
                                    />
                                    <v-sheet width="100" class="text-center">
                                        <v-chip
                                            class="font-weight-bold"
                                            variant="tonal"
                                            density="compact"
                                            :text="st.isRemaining ? $t('return')  : $t('give')"
                                            :prepend-icon="st.isRemaining ? 'mdi-arrow-left':'mdi-arrow-right'"
                                            :color="st.isRemaining ? color.remainStone:color.addStone"
                                        ></v-chip>
<!--                                        <div class="py-2 font-weight-bold">{{st.jewelryCode}}</div>-->
                                        {{ stoneMap[st?.stoneTypeId].name }}<br>
                                        {{ st.status }}
                                    </v-sheet>
<!--                                    <v-sheet width="70">-->
<!--                                    </v-sheet>-->
                                    <v-sheet width="70">
                                        <span>{{ st.length }}mm</span> <br>
                                        <strong
                                            :class="`text-${(st.isRemaining ? color.remainStone: color.addStone)}`"
                                        >
                                            <span v-if="!st.isRemaining">+</span>
                                            <span v-if="st.isRemaining">-</span>
                                            {{ st.weight }}
                                        </strong>
                                    </v-sheet>
                                    <UtilDateView
                                        class="text-caption"
                                        format="DD/MM/YYYY hh:mm a"
                                        :date="st.updatedAt"
                                        :show-day="true"
                                    />
                                    <v-sheet width="70" class="text-end">

                                    </v-sheet>
                                    <UtilNoteView
                                        :width="120"
                                        :note="st.note"
                                    />
                                    <v-sheet width="150" class="text-end">
                                        <v-btn
                                            size="small"
                                            :text="$t('return')"
                                            variant="tonal"
                                            :color="color.remainStone"
                                            append-icon="mdi-arrow-left-box"
                                            @click="onDialog(true, st)"
                                            v-if="!st.isRemaining"
                                        ></v-btn>
                                        <v-btn
                                            color="error"
                                            icon="mdi-delete-outline"
                                            variant="tonal"
                                            density="comfortable"
                                            class="ml-2"
                                            @click="cancelItem(st)"
                                        ></v-btn>
                                    </v-sheet>
                                </div>
                            </template>
                        </v-list-item>
                        <v-divider></v-divider>
                    </template>
                </v-expansion-panel-text>
            </v-expansion-panel>

        </v-expansion-panels>
<!--		<template v-if="items && items.length > 0" v-for="(item, i) in items">-->
<!--			<v-list-item class="text-body-2">-->
<!--				<template #default>-->
<!--					<div class="d-flex text-body-2 flex-row align-center justify-space-between">-->
<!--						<v-sheet width="20">{{ i + 1 }}-</v-sheet>-->
<!--						<v-sheet width="100" class="text-center">-->
<!--							<v-chip-->
<!--								class="font-weight-bold"-->
<!--								variant="elevated"-->
<!--								elevation="5"-->
<!--								:text="item.isRemaining ? $t('return')  : $t('give')"-->
<!--								:prepend-icon="item.isRemaining ? 'mdi-arrow-down':'mdi-arrow-up'"-->
<!--								:color="item.isRemaining ? color.remainStone:color.addStone"-->
<!--							></v-chip>-->
<!--							<div class="py-2 font-weight-bold">{{item.jewelryCode}}</div>-->
<!--						</v-sheet>-->
<!--						<v-sheet width="70">-->
<!--							{{ stoneMap[item?.stoneTypeId].name }}-->
<!--						</v-sheet>-->
<!--						<UtilDateView-->
<!--							class="text-caption"-->
<!--							format="DD/MM/YYYY hh:mm a"-->
<!--							:date="item.updatedAt"-->
<!--							:show-day="true"-->
<!--						/>-->
<!--						<UtilImage-->
<!--							:width="70"-->
<!--							:height="70"-->
<!--							:src="item.photoUrl"-->
<!--							:dialog="true"-->
<!--							:cover="true"-->
<!--						/>-->
<!--						<v-sheet width="70">{{ item.length }}mm</v-sheet>-->
<!--						<v-sheet width="70" class="text-end">-->
<!--							<strong-->
<!--								class="text-indigo"-->
<!--								:class="!item.isRemaining ? 'text-error': ''"-->
<!--							>-->
<!--								<span v-if="item.isRemaining">+</span>-->
<!--								<span v-if="!item.isRemaining">-</span>-->
<!--								{{ item.weight }}-->
<!--							</strong>-->
<!--						</v-sheet>-->
<!--						<UtilNoteView-->
<!--							:width="120"-->
<!--							:note="item.note"-->
<!--						/>-->
<!--						<div class="text-end">-->
<!--							<v-btn-->
<!--								color="warning"-->
<!--								icon="mdi-undo"-->
<!--								variant="text"-->
<!--								@click="cancelItem(item)"-->
<!--							></v-btn>-->
<!--						</div>-->
<!--					</div>-->
<!--				</template>-->
<!--			</v-list-item>-->
<!--			<v-divider></v-divider>-->
<!--		</template>-->
	</v-list>
	<v-dialog
		width="auto"
		persistent
		v-model="dialog"
	>
		<component
			:is="activeComponent"
			v-bind="eventAndProp.prop"
			v-on="eventAndProp.event"
		/>
	</v-dialog>

</template>

<style scoped>

</style>