<template>
  <q-page padding>
    <div v-if="yuklanmoqda" class="row justify-center q-py-xl">
      <q-spinner color="primary" size="3em" />
    </div>

    <div v-else-if="foydalanuvchi">
      <q-btn
        flat
        dense
        icon="arrow_back"
        label="Orqaga"
        color="primary"
        class="q-mb-md"
        @click="orqaga"
      />

      <q-card flat bordered class="q-mb-lg">
        <q-card-section>
          <div class="row items-center">
            <q-avatar
              size="80px"
              color="primary"
              text-color="white"
              class="q-mr-lg"
            >
              <span class="text-h4">{{ foydalanuvchi.name.charAt(0) }}</span>
            </q-avatar>
            <div>
              <div class="text-h5 text-weight-bold">
                {{ foydalanuvchi.name }}
              </div>
              <div class="text-body1 text-grey-7">
                @{{ foydalanuvchi.username }}
              </div>
            </div>
          </div>
        </q-card-section>

        <q-separator />

        <q-card-section>
          <div class="row q-col-gutter-md">
            <div class="col-12 col-md-6">
              <div class="text-h6 text-weight-medium q-mb-md">
                <div class="row items-center q-gutter-xs">
                  <Mail :size="20" :stroke-width="2" class="text-primary" />
                  <span>Aloqa ma'lumotlari</span>
                </div>
              </div>
              <div class="q-gutter-y-sm">
                <div class="row items-center">
                  <q-icon
                    name="email"
                    size="24px"
                    color="primary"
                    class="q-mr-md"
                  />
                  <span>{{ foydalanuvchi.email }}</span>
                </div>
                <div class="row items-center">
                  <q-icon
                    name="phone"
                    size="24px"
                    color="primary"
                    class="q-mr-md"
                  />
                  <span>{{ foydalanuvchi.phone }}</span>
                </div>
                <div class="row items-center">
                  <q-icon
                    name="language"
                    size="24px"
                    color="primary"
                    class="q-mr-md"
                  />
                  <span>{{ foydalanuvchi.website }}</span>
                </div>
              </div>
            </div>

            <div class="col-12 col-md-6">
              <div class="text-h6 text-weight-medium q-mb-md">
                <div class="row items-center q-gutter-xs">
                  <Building2
                    :size="20"
                    :stroke-width="2"
                    class="text-primary"
                  />
                  <span>Kompaniya</span>
                </div>
              </div>
              <div class="q-gutter-y-sm">
                <div>
                  <strong>Nomi:</strong> {{ foydalanuvchi.company.name }}
                </div>
                <div>
                  <strong>Slogan:</strong>
                  {{ foydalanuvchi.company.catchPhrase }}
                </div>
                <div>
                  <strong>Biznes:</strong> {{ foydalanuvchi.company.bs }}
                </div>
              </div>
            </div>

            <div class="col-12">
              <div class="text-h6 text-weight-medium q-mb-md">
                <div class="row items-center q-gutter-xs">
                  <MapPin :size="20" :stroke-width="2" class="text-primary" />
                  <span>Manzil</span>
                </div>
              </div>
              <div>
                {{ foydalanuvchi.address.street }},
                {{ foydalanuvchi.address.suite }}<br />
                {{ foydalanuvchi.address.city }},
                {{ foydalanuvchi.address.zipcode }}
              </div>
            </div>
          </div>
        </q-card-section>
      </q-card>

      <q-card flat bordered>
        <q-tabs
          v-model="faolTab"
          dense
          align="left"
          class="text-grey-7"
          active-color="primary"
        >
          <q-tab name="postlar" label="Postlar" icon="article" />
          <q-tab name="albumlar" label="Albumlar" icon="photo_album" />
          <q-tab name="todolar" label="Topshiriqlar" icon="task" />
        </q-tabs>

        <q-separator />

        <q-tab-panels v-model="faolTab" animated>
          <q-tab-panel name="postlar">
            <div v-if="postlarYuklanmoqda" class="text-center q-py-lg">
              <q-spinner color="primary" size="2em" />
            </div>
            <div v-else-if="postlar.length > 0" class="q-gutter-md">
              <q-card
                v-for="post in postlar"
                :key="post.id"
                flat
                bordered
                class="cursor-pointer hover-card"
                @click="$router.push(`/posts/${post.id}`)"
              >
                <q-card-section>
                  <div class="text-h6 text-weight-medium">{{ post.title }}</div>
                  <p class="text-grey-8 q-mt-sm">
                    {{ post.body.substring(0, 150) }}...
                  </p>
                </q-card-section>
              </q-card>
            </div>
            <div v-else class="text-center text-grey-7 q-py-lg">
              Postlar topilmadi
            </div>
          </q-tab-panel>

          <q-tab-panel name="albumlar">
            <div v-if="albumlarYuklanmoqda" class="text-center q-py-lg">
              <q-spinner color="primary" size="2em" />
            </div>
            <div v-else-if="albumlar.length > 0" class="row q-col-gutter-md">
              <div
                v-for="album in albumlar"
                :key="album.id"
                class="col-12 col-sm-6 col-md-4"
              >
                <q-card
                  flat
                  bordered
                  class="cursor-pointer hover-card"
                  @click="$router.push(`/albums/${album.id}`)"
                >
                  <q-card-section>
                    <div class="row items-center">
                      <q-icon
                        name="photo_album"
                        size="32px"
                        color="primary"
                        class="q-mr-md"
                      />
                      <div class="text-subtitle1 text-weight-medium">
                        {{ album.title }}
                      </div>
                    </div>
                  </q-card-section>
                </q-card>
              </div>
            </div>
            <div v-else class="text-center text-grey-7 q-py-lg">
              Albumlar topilmadi
            </div>
          </q-tab-panel>

          <q-tab-panel name="todolar">
            <div v-if="todolarYuklanmoqda" class="text-center q-py-lg">
              <q-spinner color="primary" size="2em" />
            </div>
            <div v-else-if="todolar.length > 0" class="q-gutter-sm">
              <q-card v-for="todo in todolar" :key="todo.id" flat bordered>
                <q-card-section class="row items-center">
                  <q-checkbox
                    :model-value="todo.completed"
                    color="positive"
                    disable
                    class="q-mr-md"
                  />
                  <span
                    :class="todo.completed ? 'text-strike text-grey-7' : ''"
                  >
                    {{ todo.title }}
                  </span>
                </q-card-section>
              </q-card>
            </div>
            <div v-else class="text-center text-grey-7 q-py-lg">
              Topshiriqlar topilmadi
            </div>
          </q-tab-panel>
        </q-tab-panels>
      </q-card>
    </div>
  </q-page>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useQuasar } from "quasar";
import { Mail, Building2, MapPin } from "lucide-vue-next";
import {
  getFoydalanuvchiById,
  getFoydalanuvchiPostlari,
  getFoydalanuvchiAlbumlari,
  getFoydalanuvchiTodolari,
} from "../services/userService";

const route = useRoute();
const router = useRouter();
const $q = useQuasar();

const foydalanuvchi = ref(null);
const yuklanmoqda = ref(true);
const faolTab = ref("postlar");

const postlar = ref([]);
const postlarYuklanmoqda = ref(false);

const albumlar = ref([]);
const albumlarYuklanmoqda = ref(false);

const todolar = ref([]);
const todolarYuklanmoqda = ref(false);

const malumotlarniYuklash = async () => {
  try {
    yuklanmoqda.value = true;
    const id = route.params.id;
    foydalanuvchi.value = await getFoydalanuvchiById(id);

    // Postlarni yuklash
    postlarYuklanmoqda.value = true;
    postlar.value = await getFoydalanuvchiPostlari(id);
    postlarYuklanmoqda.value = false;

    // Albumlarni yuklash
    albumlarYuklanmoqda.value = true;
    albumlar.value = await getFoydalanuvchiAlbumlari(id);
    albumlarYuklanmoqda.value = false;

    // Todolarni yuklash
    todolarYuklanmoqda.value = true;
    todolar.value = await getFoydalanuvchiTodolari(id);
    todolarYuklanmoqda.value = false;
  } catch (err) {
    $q.notify({
      type: "negative",
      message: "Xatolik yuz berdi",
      caption: err.message,
    });
    router.push("/users");
  } finally {
    yuklanmoqda.value = false;
  }
};

const orqaga = () => {
  router.push("/users");
};

onMounted(() => {
  malumotlarniYuklash();
});
</script>

<style scoped>
.hover-card {
  transition: all 0.3s ease;
}

.hover-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}
</style>
