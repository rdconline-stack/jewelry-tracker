<script setup lang="ts">
import FormAddMaterialNote from "~/components/Entry/Accessory/FormAddMaterialNote.vue";
import {useDateFormat, useTimeAgo} from "@vueuse/core";

const {data: items} = await useFetch('/api/entry-material-note');
const dialog = ref(false);
const isRemainingSelected = ref(false);
const onDialog = (isRemaining: boolean) => {
  dialog.value = true;
  isRemainingSelected.value = isRemaining;
}
</script>

<template>
  <div>
    <v-list height="650" class="pa-0 overflow-y-auto">
      <v-divider></v-divider>
      <v-list-item class="px-2">
        <v-row dense>
          <v-col>
            <v-btn
                block
                text="បញ្ជូលលើកញ្ចប់"
                variant="elevated"
                color="indigo"
                append-icon="mdi-arrow-up-box"
                @click="onDialog(false)"
            ></v-btn>

          </v-col>
          <v-col>
            <v-btn
                block
                variant="elevated"
                color="error"
                append-icon="mdi-arrow-down-box"
                text="ទទួលត្រលប់"
                @click="onDialog(true)"
            ></v-btn>
          </v-col>
        </v-row>
      </v-list-item>
      <v-divider></v-divider>
      <!--      បញ្ជីរាយគ្រឿងលោហះ-->
      <template v-for="(item, i) in items">
        <v-list-item :class="item.isRemaining ? 'bg-red-lighten-5': ''">
          <template #default>
            <v-row dense align="center">
              <v-col cols="5">
                <div class="d-flex flex-row justify-space-around align-center">
                  <div>{{ i + 1 }}-</div>
                  <div>
                    <v-chip
                        size="small"
                        class="font-weight-bold"
                        :text="item.isRemaining ? 'ទទួល'  : 'បញ្ជូល'"
                        :prepend-icon="item.isRemaining ? 'mdi-arrow-down':'mdi-arrow-up'"
                        :color="item.isRemaining ? 'error':'indigo'"
                    ></v-chip>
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
              </v-col>
              <v-col>
                <UtilMaterialView
                    :code="item.materialCode"
                    :level="item.netLevel"
                />
              </v-col>
              <v-col>
                <UtilImage
                    :height="60"
                    :width="60"
                    :src="item.photoUrl"
                    :dialog="true"
                />
              </v-col>
              <v-col align="center">
                <div class="text-subtitle-1 font-weight-bold"><span v-if="item.weight > 0">+</span>{{ item.weight }}
                </div>
              </v-col>
              <v-col>
                <UtilNoteView
                    :width="120"
                    :note="item.note"
                />
              </v-col>
              <v-col align="end">
                <v-menu
                    location="left"
                >
                  <template v-slot:activator="{props}">
                    <v-btn
                        variant="text"
                        icon="mdi-dots-vertical-circle-outline"
                        v-bind="props"
                    ></v-btn>
                  </template>
                  <template #default>
                    <v-list class="pa-0" variant="text" density="compact">
                      <v-dialog width="auto" persistent>
                        <template v-slot:activator="{props}">
                          <v-list-item
                              class="text-body-2"
                              base-color="error"
                              v-bind="props"
                          >
                            <template #append>
                              លុបចេញ
                            </template>
                            <template #prepend>
                              <v-icon>mdi-delete</v-icon>
                            </template>
                          </v-list-item>
                        </template>
                        <template v-slot:default="{isActive}">
                          <UtilAskToDelete
                              :text="'ពិតជាចង់លុប?'"
                              @disprove="isActive.value = false"
                              @confirm="arg => {
                                isActive.value = false;
                              }"
                          />
                        </template>
                      </v-dialog>
                      <v-divider></v-divider>
                      <!--                      <v-dialog width="auto" persistent>-->
                      <!--                        <template v-slot:activator="{props}">-->
                      <!--                          <v-list-item-->
                      <!--                              class="text-body-2"-->
                      <!--                              base-color="warning"-->
                      <!--                              v-bind="props"-->
                      <!--                          >-->
                      <!--                            <template #append>-->
                      <!--                              ត្រលប់-->
                      <!--                            </template>-->
                      <!--                            <template #prepend>-->
                      <!--                              <v-icon>mdi-restore</v-icon>-->
                      <!--                            </template>-->
                      <!--                          </v-list-item>-->
                      <!--                        </template>-->
                      <!--                        <template v-slot:default="{isActive}">-->
                      <!--                          <UtilAskToDelete-->
                      <!--                              :text="'ពិតជាចង់ត្រលប់?'"-->
                      <!--                              :type="'warning'"-->
                      <!--                              :icon="'mdi-restore'"-->
                      <!--                              @disprove="isActive.value = false"-->
                      <!--                              @confirm="arg => {-->
                      <!--                                isActive.value = false;-->
                      <!--                              }"-->
                      <!--                          />-->
                      <!--                        </template>-->
                      <!--                      </v-dialog>-->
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
      <FormAddMaterialNote
          :is-remaining="isRemainingSelected"
          @close="args => {
            dialog = false
          }"
      />
    </v-dialog>
  </div>
</template>

<style scoped>

</style>