<template>
  <q-page padding>
    <div v-if="yuklanmoqda" class="row justify-center q-py-xl">
      <q-spinner color="primary" size="3em" />
    </div>

    <div v-else-if="album">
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
            <q-icon
              name="photo_album"
              size="48px"
              color="primary"
              class="q-mr-md"
            />
            <div>
              <div class="text-h5 text-weight-bold">{{ album.title }}</div>
              <div class="text-caption text-grey-7">
                Album ID: {{ album.id }}
              </div>
            </div>
          </div>
        </q-card-section>
      </q-card>

      <div v-if="rasmlarYuklanmoqda" class="row justify-center q-py-xl">
        <q-spinner color="primary" size="2em" />
        <p class="q-ml-md">Rasmlar yuklanmoqda...</p>
      </div>

      <div v-else-if="rasmlar.length > 0">
        <div class="text-h6 text-weight-medium q-mb-md">
          <div class="row items-center q-gutter-xs">
            <Camera :size="20" :stroke-width="2" class="text-primary" />
            <span>Rasmlar ({{ rasmlar.length }})</span>
          </div>
        </div>
        <div class="row q-col-gutter-md">
          <div
            v-for="rasm in rasmlar"
            :key="rasm.id"
            class="col-6 col-sm-4 col-md-3 col-lg-2"
          >
            <q-card
              flat
              bordered
              class="rasm-card cursor-pointer"
              @click="rasmniOchish(rasm)"
            >
              <q-img :src="rasm.thumbnailUrl" :ratio="1" loading="lazy">
                <template v-slot:loading>
                  <q-spinner color="white" />
                </template>
              </q-img>
              <q-card-section class="text-caption ellipsis">
                {{ rasm.title }}
              </q-card-section>
            </q-card>
          </div>
        </div>
      </div>

      <q-card v-else flat bordered class="text-center q-py-xl">
        <q-card-section>
          <q-icon name="photo" size="4em" color="grey-5" />
          <p class="text-h6 text-grey-7 q-mt-md">Bu albumda rasmlar yo'q</p>
        </q-card-section>
      </q-card>
    </div>

    <q-dialog v-model="rasmDialogi" maximized>
      <q-card v-if="tanlangaRasm">
        <q-bar class="bg-primary text-white">
          <q-space />
          <q-btn dense flat icon="close" v-close-popup />
        </q-bar>

        <q-card-section class="q-pa-none bg-black">
          <div class="row justify-center items-center" style="min-height: 80vh">
            <q-img
              :src="tanlanganRasm.url"
              fit="contain"
              style="max-width: 100%; max-height: 80vh"
            />
          </div>
        </q-card-section>

        <q-card-section>
          <div class="text-h6">{{ tanlanganRasm.title }}</div>
        </q-card-section>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useQuasar } from "quasar";
import { Camera } from "lucide-vue-next";
import { getAlbumById } from "../services/albumService";
import { getAlbumRasmlari } from "../services/photoService";

const route = useRoute();
const router = useRouter();
const $q = useQuasar();

const album = ref(null);
const rasmlar = ref([]);
const yuklanmoqda = ref(true);
const rasmlarYuklanmoqda = ref(false);
const rasmDialogi = ref(false);
const tanlanganRasm = ref(null);

const malumotlarniYuklash = async () => {
  try {
    yuklanmoqda.value = true;
    const id = route.params.id;

    album.value = await getAlbumById(id);

    // Rasmlarni yuklash
    rasmlarYuklanmoqda.value = true;
    rasmlar.value = await getAlbumRasmlari(id);
    rasmlarYuklanmoqda.value = false;
  } catch (err) {
    $q.notify({
      type: "negative",
      message: "Xatolik yuz berdi",
      caption: err.message,
    });
    router.push("/albums");
  } finally {
    yuklanmoqda.value = false;
  }
};

const rasmniOchish = (rasm) => {
  tanlanganRasm.value = rasm;
  rasmDialogi.value = true;
};

const orqaga = () => {
  router.push("/albums");
};

onMounted(() => {
  malumotlarniYuklash();
});
</script>

<style scoped>
.rasm-card {
  transition: all 0.3s ease;
}

.rasm-card:hover {
  transform: scale(1.05);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
}

.ellipsis {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
