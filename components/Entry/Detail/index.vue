<script setup lang="ts">

import type {Action} from "~/types/action";
import type {Header} from "~/types/type";
import { UseClipboard } from '@vueuse/components'
import {reasons} from "~/types/reason";
import UtilAskToDelete from "~/components/Util/AskToDelete.vue";
import UtilFreezeItem from "~/components/Util/FreezeItem.vue";
import EntryReturn from "~/components/Entry/Return/index.vue";
import EntryNote from "~/components/Entry/Note/index.vue";

defineEmits(['viewEntry']);
const itemsPerPage = ref(25);
const filter = inject<any>('entryFilter');
const serverPagination = ref<any>({});
const serverItems = ref<any[]>();
const serverSummary = ref<any>({});
const loading = ref(false);
const selectedItem = ref<any>();
const freezeReason = reasons;
const otherReasonValue = ref(null);
const dialog = ref(false);
const dialogComponent = shallowRef();
const componentProps = ref();
const componentEvents = ref();
const headers = ref<Header[]>([
    {
        title: $t('index'),
        align: 'start',
        sortable: false,
        key: 'index',
        width: 20
    },
    {
        title: $t('updatedAt'),
        align: 'start',
        key: 'updatedAt',
        sortable: true,
    },
	{
		title: $t('complement') + ' ⚠',
		align: 'start',
		key: 'complements',
		sortable: false,
	},
    {
        title: $t('jeweller'),
        align: 'center',
        key: 'jewellerIds',
        sortable: false,
		minWidth: '120'
    },
    {
        title: $t('photo'),
        align: 'center',
        key: 'photo',
        value: 'avatarUrl',
        sortable: false,
        width: 120,
    },
    {
        title: $t('entryInformation'),
        align: 'start',
        key: 'entryInfo',
        sortable: false,
    },
    {
        title: $t('remark'),
        align: 'start',
        key: 'remark',
        sortable: false,
    },
    {
        title: $t('jewelryInfo'),
        align: 'start',
        key: 'jewelryInfo',
        sortable: false,
    },
    {
        title: $t('weight'),
        align: 'start',
        key: 'weight',
        sortable: false,
        width: 200,
    },
    {
        title: $t('status'),
        align: 'end',
        key: 'status',
        value: 'isFinished',
        sortable: true,
        width: 60
    },
    {
        title: '...',
        align: 'end',
        key: 'action',
        sortable: false,
        width: 40
    },
]);
const fetchServerItems = async () => {
    loading.value = true;
    const {records, pagination, summary} = await useEntry().detailList(filter.value || {});
    if (records) {
        serverItems.value = records || [];
    }
    if (pagination) {
        serverPagination.value = pagination;
    }
    if (summary) {
        serverSummary.value = summary;
    }
    loading.value = false
}
const onPageChange = (event: any) => {
    const pagination = useUtil().handlePageChange(event, filter.value);
    filter.value = {
        ...filter.value,
        ...pagination
    };
    fetchServerItems();
}
const onCancelReturn = async () => {
    const submit = {
        entryId: selectedItem.value.entryId,
        jewelryId: selectedItem.value.jewelryId,
        isFinished: false
    }
    const res = await useEntry().toggleFinishDetail(submit);
    if (res) {
        dialog.value = false;
        await fetchServerItems();
    }
}
const onSubmitFrozenItem = async () => {
    const submit = {
        id: selectedItem.value.id,
        entryId: selectedItem.value.entryId,
        jewelryId: selectedItem.value.jewelryId,
        note: {
            reason: otherReasonValue.value,
            photoUrls: ''
        }
    }
	console.log(submit)
    const res = await useEntry().toggleFreezeDetail(submit);
    if (res) {
        dialog.value = false;
        await fetchServerItems();
    }
}
const onClose = (event: any) => {
    if (event) {
        fetchServerItems()
    }
    dialog.value = false;
}
const actions: Action[] = [
    {
        title: $t('entryDetailNotes'),
        icon: 'mdi-note-search-outline',
        enableState: 'id',
        onChange(item: any) {
            componentProps.value = {
                title: $t('entryDetailNotes'),
                item: item
            }
            componentEvents.value = {
                close: onClose
            }
            dialogComponent.value = EntryNote;
            dialog.value = true;
        }
    },
    {
        title: $t('returnJewelryFromJeweller'),
        icon: 'mdi-arrow-down-box',
        coverState: 'isFinished',
        showState: '',
        enableState: '',
        disableState: 'isFrozen',
        onChange(item: any) {
            componentProps.value = {
                item: item
            }
            componentEvents.value = {
                close: onClose
            }
            dialogComponent.value = EntryReturn;
            dialog.value = true;
        }
    },
    {
        title: $t('cancelReturnFromJeweller'),
        icon: 'mdi-undo',
        showState: 'isFinished',
        coverState: '',
        enableState: '',
        disableState: 'isFrozen',
        onChange(item: any) {
            selectedItem.value = item;
            componentProps.value = {
                text: `លុបទទួលគ្រឿងទម្ងន់ទទួល ០! (${item.jewelryCode})`,
                type: 'warning',
                icon: 'mdi-undo',
            }
            componentEvents.value = {
                confirm: onCancelReturn,
                disprove: onClose
            }
            dialogComponent.value = UtilAskToDelete;
            dialog.value = true;
        }
    },
    {
        title: $t('freeze'),
        icon: 'mdi-snowflake',
        showState: '',
        coverState: 'isFrozen',
        enableState: '',
        disableState: 'isFrozen',
        onChange(item: any) {
			selectedItem.value = item
            componentProps.value = {
                title: ($t('freezeJewelryCode') + item.jewelryCode + ' ?')
            }
            componentEvents.value = {
                confirm: onSubmitFrozenItem,
                disprove: onClose
            }
            dialogComponent.value = UtilFreezeItem;
            dialog.value = true;
        }
    },
    {
        title: $t('unFreeze'),
        icon: 'mdi-snowflake-off',
        showState: 'isFrozen',
        enableState: 'isFrozen',
        onChange(item: any) {
			selectedItem.value = item;
            componentProps.value = {
                text: `${$t('unFreezeJewelryCode')} ${item.jewelryCode} ?`,
                'text-color': "indigo",
                'icon': "mdi-snowflake-off"
            };
            componentEvents.value = {
                confirm: onSubmitFrozenItem,
                disprove: onClose
            }
            dialogComponent.value = UtilAskToDelete;
            dialog.value = true;
        }
    }
];
defineExpose({
    fetchServerItems
})
</script>

<template>
    <v-data-table-server
            fixed-header
            fixed-footer
            :height="$vuetify.display.height - 240"
            :headers="headers"
            :items="<any[]>serverItems"
            :itemsPerPage="itemsPerPage"
            :items-length="serverPagination.totalRecord || 0"
            @update:itemsPerPage="onPageChange({limit: $event})"
            @update:page="onPageChange({page: $event})"
            @update:sortBy="onPageChange({sortBy: $event})"
            :loading="loading"
            item-value="id"
            hover
    >
<!--        <template #top>-->
<!--            <EntryDetailFilter-->
<!--                    @filter="onFilter"-->
<!--            />-->
<!--            <v-divider></v-divider>-->
<!--        </template>-->
        <template #loading>
            <v-skeleton-loader
                    type="table-row@2"
            ></v-skeleton-loader>
        </template>

        <template #item.index="{index}">
            {{ index + 1 }}.
        </template>
        <template #item.status="{item}">
            <div v-if="!item.isFrozen">
                <v-chip
                        size="small"
                        class="font-weight-bold"
                        v-if="!item.isFinished"
                        append-icon="mdi-account-clock-outline"
                        variant="outlined"
                        color="warning"
                        label
                        :text="$t('progress')"
                ></v-chip>
                <v-chip
                        size="small"
                        class="font-weight-bold"
                        v-if="item.isFinished"
                        append-icon="mdi-check-circle-outline"
                        variant="outlined"
                        label
                        color="success"
                        :text="$t('finished')"
                ></v-chip>
            </div>
            <v-chip
                    size="small"
                    class="font-weight-bold"
                    v-if="item.isFrozen"
                    append-icon="mdi-snowflake"
                    :text="$t('froze')"
                    label
                    variant="outlined"
                    color="indigo-lighten-4"
            >

            </v-chip>
        </template>
        <template #item.updatedAt="{value}">
            <UtilDateView
				class="text-caption"
                    v-if="value"
                    :date="value"
                    format="DD/MM/YYYY hh:mm a"
                    :show-day="true"
            />
        </template>
		<template #item.complements="{value}">
			<div class="d-flex flex-column ga-1 ">
				<v-chip size="small" label color="error" v-for="complement in value">
					{{complement}}
				</v-chip>
			</div>
		</template>
        <template #item.jewellerIds={item}>
<!--            <div class="d-flex justify-end" >-->
<!--                <LabelStaff-->
<!--                    v-if="item.jewellerId"-->
<!--                        :staffs="[item.jewellerId]"-->
<!--                />-->
<!--                <LabelStaff-->
<!--                    v-else-if="item.jewellerIds && item.jewellerIds.length"-->
<!--                        :staffs="item.jewellerIds"-->
<!--                />-->
<!--            </div>-->
<!--			<EntryJewellerUpdate-->
<!--				:width="200"-->
<!--			/>-->
        </template>
        <template #item.photo="{value}">
            <UtilImage
                    :width="120"
                    :height="80"
                    :src="value"
                    :cover="true"
                    :dialog="true"
            />
        </template>
        <template #item.entryInfo="{item}">
            <div>
                <div>
                    {{ $t('entryNumber') }}៖
                    <a href="#" @click="$emit('viewEntry', item.entryNumber)"
                       class="font-weight-bold">{{ item.entryNumber }}</a>
                </div>
                <div>{{ $t('entryType') }}៖
                    <LogicEntryCategory
                            :id="item.entryCategoryId"
                            v-slot="{icon, title, color}"
                    >
                        <v-chip
                                size="small"
                                :prepend-icon="icon"
                                :text="title"
                                :color="color"
                        ></v-chip>
                    </LogicEntryCategory>
                </div>
            </div>
        </template>
        <template #item.remark="{value}">
            <UtilNoteView
                    :note="value"
                    :width="120"
            />
        </template>
        <template #item.jewelryInfo="{item}">
            <div class="d-flex flex-column">
                <v-badge
                        icon="mdi-lock"
                        color="error"
                        inline
                        v-model="item.isFrozen"
                >
                    <UseClipboard  v-slot="{copy, copied}" :source="item.jewelryCode">
                        <div class="font-weight-bold text-indigo" >
                            {{ item.jewelryCode }}
                            <v-btn
                                variant="text"
                                :icon="copied ? 'mdi-clipboard-check':'mdi-clipboard-outline'"
                               @click="copy()"
                                size="small"
                                density="compact"
                            />
                        </div>
                    </UseClipboard>
                </v-badge>
                <UtilMaterialView
                        :code="item.materialCode"
                        :level="item.netLevel"
                />
            </div>
        </template>
        <template #item.weight="{item}">
            <EntryWeight
                    v-bind="item"
            />
        </template>
        <template #item.photoFinished="{value}">
            <div v-if="value" class="d-flex align-center">
                <UtilImage
                        :width="120"
                        :height="80"
                        :src="value"
                        :cover="true"
                        :dialog="true"
                />
            </div>
        </template>
        <template #item.action="{item}">
            <UtilActions
                    :lists="actions"
                    :item="item"
            />
        </template>
        <template #no-data>
            <UtilEmpty
                    :title="$t('noData')"
            />
        </template>
    </v-data-table-server>
    <div>
        <v-dialog
                v-model="dialog"
                width="auto"
                persistent
        >
            <component
                    :is="dialogComponent"
                    v-bind="componentProps"
                    v-on="componentEvents"
            >
                <template #body v-if="dialogComponent === UtilFreezeItem">
                    <v-list
                            class="ma-0 pa-0"
                    >
                        <template v-for="(reason, i) in freezeReason">
                            <v-list-item
                                    :value="i"
                                    @click="otherReasonValue = reason.value"
                            >
                                <template v-slot:prepend="{ isActive }">
                                    <v-list-item-action start>
                                        <v-checkbox-btn :model-value="isActive"></v-checkbox-btn>
                                    </v-list-item-action>
                                    <v-list-item-action end>
                                        {{ reason.title }}
                                    </v-list-item-action>
                                </template>
                            </v-list-item>
                            <v-divider></v-divider>
                        </template>
                        <v-list-item class="pa-2">
                            <v-textarea
                                    rows="2"
                                    variant="outlined"
                                    density="comfortable"
                                    hide-details
                                    v-model="otherReasonValue"
                                    placeholder="ផ្សេងៗ"
                            ></v-textarea>
                        </v-list-item>
                    </v-list>
                </template>
            </component>
        </v-dialog>
    </div>
</template>

<style scoped>

</style>