<template>
  <q-page padding>
    <div class="page-header q-mb-lg">
      <div class="row items-center q-gutter-sm">
        <Users :size="32" :stroke-width="2" class="text-primary" />
        <div>
          <h4 class="text-h4 text-weight-bold q-ma-none">Foydalanuvchilar</h4>
          <p class="text-body2 text-grey-7 q-mt-sm">
            Barcha foydalanuvchilar ro'yxati
          </p>
        </div>
      </div>
    </div>

    <q-card flat bordered class="q-mb-md">
      <q-card-section>
        <q-input
          v-model="qidiruvMatni"
          outlined
          dense
          placeholder="Ism, email yoki username bo'yicha qidirish..."
          @update:model-value="qidirishDebounced"
        >
          <template v-slot:prepend>
            <q-icon name="search" />
          </template>
          <template v-slot:append v-if="qidiruvMatni">
            <q-icon
              name="close"
              class="cursor-pointer"
              @click="qidiruvniBekitish"
            />
          </template>
        </q-input>
      </q-card-section>
    </q-card>

    <div v-if="yuklanmoqda" class="row justify-center q-py-xl">
      <q-spinner color="primary" size="3em" />
    </div>

    <q-banner v-else-if="xatolik" rounded class="bg-negative text-white">
      <template v-slot:avatar>
        <q-icon name="error" />
      </template>
      {{ xatolik }}
    </q-banner>

    <div v-else-if="foydalanuvchilar.length > 0" class="row q-col-gutter-md">
      <div
        v-for="foydalanuvchi in foydalanuvchilar"
        :key="foydalanuvchi.id"
        class="col-12 col-md-6 col-lg-4"
      >
        <q-card flat bordered class="user-card full-height">
          <q-card-section>
            <div class="row items-center q-mb-md">
              <q-avatar
                size="60px"
                color="primary"
                text-color="white"
                class="q-mr-md"
              >
                <span class="text-h5">{{ foydalanuvchi.name.charAt(0) }}</span>
              </q-avatar>
              <div class="col">
                <div class="text-h6 text-weight-medium">
                  {{ foydalanuvchi.name }}
                </div>
                <div class="text-caption text-grey-7">
                  @{{ foydalanuvchi.username }}
                </div>
              </div>
            </div>

            <q-separator class="q-my-md" />

            <div class="q-gutter-y-sm">
              <div class="row items-center">
                <q-icon
                  name="email"
                  size="20px"
                  color="grey-7"
                  class="q-mr-sm"
                />
                <span class="text-body2">{{ foydalanuvchi.email }}</span>
              </div>
              <div class="row items-center">
                <q-icon
                  name="phone"
                  size="20px"
                  color="grey-7"
                  class="q-mr-sm"
                />
                <span class="text-body2">{{ foydalanuvchi.phone }}</span>
              </div>
              <div class="row items-center">
                <q-icon
                  name="language"
                  size="20px"
                  color="grey-7"
                  class="q-mr-sm"
                />
                <span class="text-body2">{{ foydalanuvchi.website }}</span>
              </div>
              <div class="row items-center">
                <q-icon
                  name="business"
                  size="20px"
                  color="grey-7"
                  class="q-mr-sm"
                />
                <span class="text-body2">{{ foydalanuvchi.company.name }}</span>
              </div>
            </div>
          </q-card-section>

          <q-separator />

          <q-card-actions align="center">
            <q-btn
              flat
              dense
              color="primary"
              label="Batafsil"
              icon="visibility"
              @click="batafsil(foydalanuvchi.id)"
            />
          </q-card-actions>
        </q-card>
      </div>
    </div>

    <q-card v-else flat bordered class="text-center q-py-xl">
      <q-card-section>
        <q-icon name="group_off" size="4em" color="grey-5" />
        <p class="text-h6 text-grey-7 q-mt-md">Foydalanuvchilar topilmadi</p>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useQuasar } from "quasar";
import { Users } from "lucide-vue-next";
import {
  getFoydalanuvchilar,
  foydalanuvchilarniQidirish,
} from "../services/userService";

const router = useRouter();
const $q = useQuasar();

const foydalanuvchilar = ref([]);
const yuklanmoqda = ref(true);
const xatolik = ref(null);
const qidiruvMatni = ref("");
let qidiruvTimeout = null;

const foydalanuvchilarniYuklash = async () => {
  try {
    yuklanmoqda.value = true;
    xatolik.value = null;
    foydalanuvchilar.value = await getFoydalanuvchilar();
  } catch (err) {
    xatolik.value = "Foydalanuvchilarni yuklashda xatolik yuz berdi";
    $q.notify({
      type: "negative",
      message: "Xatolik yuz berdi",
      caption: err.message,
    });
  } finally {
    yuklanmoqda.value = false;
  }
};

const qidirishDebounced = () => {
  clearTimeout(qidiruvTimeout);
  qidiruvTimeout = setTimeout(async () => {
    if (qidiruvMatni.value.trim()) {
      try {
        foydalanuvchilar.value = await foydalanuvchilarniQidirish(
          qidiruvMatni.value,
        );
      } catch (err) {
        console.error("Qidirishda xatolik:", err);
      }
    } else {
      await foydalanuvchilarniYuklash();
    }
  }, 300);
};

const qidiruvniBekitish = () => {
  qidiruvMatni.value = "";
  foydalanuvchilarniYuklash();
};

const batafsil = (id) => {
  router.push(`/users/${id}`);
};

onMounted(() => {
  foydalanuvchilarniYuklash();
});
</script>

<style scoped>
.user-card {
  transition: all 0.3s ease;
}

.user-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
}

.page-header {
  border-left: 4px solid var(--q-primary);
  padding-left: 16px;
}
</style>
