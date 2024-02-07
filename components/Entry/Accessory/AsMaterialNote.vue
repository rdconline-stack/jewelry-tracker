<script setup lang="ts">
import FormAddMaterialNote from "~/components/Entry/Accessory/FormAddMaterialNote.vue";
import {useDateFormat, useTimeAgo} from "@vueuse/core";

const {data: items} = await useFetch('/api/entry-material-not');
</script>

<template>
  <div>

    <v-list height="450" class="pa-0 overflow-y-auto">
      <v-divider></v-divider>
      <v-dialog
          width="auto"
          persistent
      >
        <template v-slot:activator="{props}">
          <v-list-item
              class="px-2"
          >
            <v-btn
                block
                text="បន្ថែមលោះ"
                variant="flat"
                color="indigo"
                append-icon="mid-plus"
                v-bind="props"
            ></v-btn>
          </v-list-item>
        </template>
        <template v-slot:default="{isActive}">
          <FormAddMaterialNote
              @close="isActive.value=false"
          />
        </template>
      </v-dialog>
      <v-divider></v-divider>
      <template v-for="(item, i) in items">
        <v-list-item>
          <template #default>
            <v-row dense align="center">

              <v-col cols="4">
                <div class="d-flex flex-row justify-space-around">
                  <div>{{ i + 1 }}-</div>
                  <div class="text-caption">
                    <p>
                      {{ useDateFormat(item.createdAt, 'Do/MMM/YY hh:mm A').value }}
                    </p>
                    <strong>{{ useTimeAgo(item.createdAt).value }} ({{useDateFormat(item.createdAt, 'dddd').value}})</strong>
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
                <UtilMaterialView
                    :code="item.materialCode"
                    :level="item.netLevel"
                />
              </v-col>
              <v-col align="center">
                <div class="text-body-2"><span v-if="item.weight > 0">+</span>{{ item.weight }}</div>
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
                      <v-dialog width="auto" persistent>
                        <template v-slot:activator="{props}">
                          <v-list-item
                              class="text-body-2"
                              base-color="warning"
                              v-bind="props"
                          >
                            <template #append>
                              ត្រលប់
                            </template>
                            <template #prepend>
                              <v-icon>mdi-restore</v-icon>
                            </template>
                          </v-list-item>
                        </template>
                        <template v-slot:default="{isActive}">
                          <UtilAskToDelete
                              :text="'ពិតជាចង់ត្រលប់?'"
                              :type="'warning'"
                              :icon="'mdi-restore'"
                              @disprove="isActive.value = false"
                              @confirm="arg => {
                                isActive.value = false;
                              }"
                          />
                        </template>
                      </v-dialog>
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

</template>

<style scoped>

</style>