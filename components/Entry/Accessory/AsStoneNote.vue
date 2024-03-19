<script setup lang="ts">
import {useDateFormat, useTimeAgo} from "@vueuse/core";

const {data: itemFetch} = await useFetch('/api/entry-stone-note');
const items = ref<any[]>()
if (itemFetch.value) {
    items.value = itemFetch.value
}
const dialog = ref(false);
const isRemainingSelected = ref(false);
const stoneMap = await useStone();
const onDialog = (isRemaining: boolean) => {
    dialog.value = true;
    isRemainingSelected.value = isRemaining;
}
const color = inject<any>('colors');
</script>

<template>
    <div>
        <v-list height="400" class="pa-0 overflow-y-auto">
            <v-divider></v-divider>
            <v-list-item class="pa-0">
                <v-row dense class="pa-2">
                    <v-col>
                        <v-btn
                            block
                            text="បន្ថែមត្បូង"
                            size="large"
                            variant="elevated"
                            append-icon="mdi-arrow-up-box"
                            :color="color.addStone"
                            @click="onDialog(false)"
                        ></v-btn>
                    </v-col>
                    <v-col>
                        <v-btn
                            block
                            size="large"
                            text="ទទួលត្បូងត្រលប់"
                            variant="elevated"
                            append-icon="mdi-arrow-down-box"
                            :color="color.remainStone"
                            @click="onDialog(true)"
                        ></v-btn>
                    </v-col>
                </v-row>
            </v-list-item>
            <v-divider></v-divider>
            <template v-for="(item, i) in items">
                <v-list-item class="text-body-2">
                    <template #default>
                        <v-row dense align="center">
                            <v-col cols="6">
                                <div class="d-flex text-body-2 flex-row align-center justify-space-around">
                                    <div>{{ i + 1 }}-</div>
                                    <div>
                                        <v-chip
                                            class="font-weight-bold"
                                            variant="elevated"
                                            elevation="5"
                                            :text="item.isRemaining ? 'ទទួល'  : 'បញ្ជូល'"
                                            :prepend-icon="item.isRemaining ? 'mdi-arrow-down':'mdi-arrow-up'"
                                            :color="item.isRemaining ? color.remainStone:color.addStone"
                                        ></v-chip>
                                    </div>
                                    <div>
                                        {{ stoneMap[item.stoneTypeId].name }}
                                    </div>
                                    <div class="text-caption">
                                        <p>
                                            {{ useDateFormat(item.createdAt, 'DD/MMM/YY hh:mm A').value }}
                                        </p>
                                        <strong>{{ useTimeAgo(item.createdAt).value }}
                                            ({{ useDateFormat(item.createdAt, 'ddd').value }})</strong>
                                    </div>
                                </div>
                            </v-col>
                            <v-col>
                                <UtilImage
                                    :height="60"
                                    :width="60"
                                    :src="item.photoUrl"
                                    :dialog="true"
                                />
                            </v-col>
                            <v-col>
                                {{ item.length }}mm
                            </v-col>
                            <v-col>
                                <strong
                                    class="text-indigo"
                                    :class="item.weight<0 ? 'text-error': ''"
                                >
                                    <span v-if="item.weight>0">+</span>
                                    {{ item.weight }}L
                                </strong>
                            </v-col>
                            <v-col>
                                <UtilNoteView
                                    :width="120"
                                    :note="item.note"
                                />
                            </v-col>
                            <v-col align="end">
                                <v-menu location="left">
                                    <template v-slot:activator="{props}">
                                        <v-btn
                                            icon="mdi-dots-vertical-circle-outline"
                                            variant="text"
                                            v-bind="props"
                                        ></v-btn>
                                    </template>
                                    <template #default>
                                        <v-list density="compact" class="pa-0" variant="text">
                                            <v-list-item
                                                base-color="red-darken-4"
                                            >
                                                <template v-slot:prepend>
                                                    លុប
                                                </template>
                                                <template v-slot:append>
                                                    <v-icon>mdi-delete</v-icon>
                                                </template>
                                            </v-list-item>
                                        </v-list>
                                    </template>
                                </v-menu>
                            </v-col>
                        </v-row>
                    </template>
                </v-list-item>
                <v-divider></v-divider>
            </template>
        </v-list>
    </div>
    <div>
        <v-dialog
            width="auto"
            persistent
            v-model="dialog"
        >
            <EntryAccessoryFormAddStoneNote
                :is-remaining="isRemainingSelected"
                @close="args => {
                     dialog=false
                }"
            />
        </v-dialog>
    </div>
</template>

<style scoped>

</style>