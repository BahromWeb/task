<template>
  <q-page class="q-pa-md">
    <div class="row justify-center">
      <div class="col-12 col-md-8 col-lg-6">
        <q-btn
          flat
          icon="arrow_back"
          label="Postlarga Qaytish"
          color="primary"
          class="q-mb-md"
          @click="$router.push({ name: 'posts' })"
        />

        <q-card flat bordered v-if="!yuklanmoqda && post">
          <q-card-section class="bg-gradient-primary text-white">
            <div class="row items-start justify-between">
              <div class="col">
                <div class="text-overline">#{{ post.id }} Post</div>
                <div class="text-h4 text-weight-bold q-mt-sm">
                  {{ post.title }}
                </div>
              </div>
              <div>
                <q-btn round flat icon="more_vert" color="white">
                  <q-menu>
                    <q-list style="min-width: 150px">
                      <q-item clickable v-close-popup @click="postniTahrirlash">
                        <q-item-section avatar>
                          <q-icon name="edit" color="secondary" />
                        </q-item-section>
                        <q-item-section>Tahrirlash</q-item-section>
                      </q-item>
                      <q-item
                        clickable
                        v-close-popup
                        @click="ochirishTasdiqlash"
                      >
                        <q-item-section avatar>
                          <q-icon name="delete" color="negative" />
                        </q-item-section>
                        <q-item-section>O'chirish</q-item-section>
                      </q-item>
                    </q-list>
                  </q-menu>
                </q-btn>
              </div>
            </div>
          </q-card-section>

          <q-separator />

          <q-card-section class="bg-grey-1">
            <div class="row q-col-gutter-md">
              <div class="col-6">
                <div class="text-caption text-grey-7">Foydalanuvchi ID</div>
                <div class="text-body2 text-weight-medium">
                  <q-icon name="person" size="18px" class="q-mr-xs" />
                  {{ post.userId }}
                </div>
              </div>
              <div class="col-6" v-if="post.createdAt">
                <div class="text-caption text-grey-7">Yaratilgan</div>
                <div class="text-body2 text-weight-medium">
                  <q-icon name="schedule" size="18px" class="q-mr-xs" />
                  {{ vaqtFormatlash(post.createdAt) }}
                </div>
              </div>
              <div class="col-12" v-if="post.updatedAt">
                <div class="text-caption text-grey-7">Oxirgi Yangilanish</div>
                <div class="text-body2 text-weight-medium">
                  <q-icon name="update" size="18px" class="q-mr-xs" />
                  {{ vaqtFormatlash(post.updatedAt) }}
                </div>
              </div>
            </div>
          </q-card-section>

          <q-separator />

          <q-card-section class="q-pa-lg">
            <div class="text-h6 text-weight-medium q-mb-md text-grey-8">
              Mazmun
            </div>
            <div
              class="text-body1 text-grey-9"
              style="white-space: pre-wrap; line-height: 1.8"
            >
              {{ post.body }}
            </div>
          </q-card-section>

          <q-separator />

          <q-card-actions class="q-pa-md">
            <q-btn
              unelevated
              color="secondary"
              icon="edit"
              label="Tahrirlash"
              @click="postniTahrirlash"
              class="q-mr-sm"
            />
            <q-btn
              outline
              color="negative"
              icon="delete"
              label="O'chirish"
              @click="ochirishTasdiqlash"
            />
            <q-space />
            <q-btn
              flat
              color="primary"
              icon="share"
              label="Ulashish"
              @click="postniUlashish"
            />
          </q-card-actions>
        </q-card>

        <q-card flat bordered v-else-if="yuklanmoqda">
          <q-card-section>
            <q-skeleton type="text" class="text-h4" />
            <q-skeleton type="text" width="60%" />
          </q-card-section>
          <q-card-section>
            <q-skeleton type="rect" height="300px" />
          </q-card-section>
        </q-card>

        <q-card flat bordered v-else>
          <q-card-section class="text-center q-pa-lg">
            <q-icon name="error_outline" size="64px" color="negative" />
            <div class="text-h6 q-mt-md text-grey-8">Post Topilmadi</div>
            <div class="text-body2 text-grey-7 q-mt-sm">
              Siz qidirayotgan post mavjud emas yoki o'chirilgan.
            </div>
            <q-btn
              unelevated
              color="primary"
              label="Postlarga O'tish"
              class="q-mt-md"
              @click="$router.push({ name: 'posts' })"
            />
          </q-card-section>
        </q-card>

        <q-card flat bordered class="q-mt-md" v-if="post">
          <q-card-section>
            <div class="row items-center justify-between q-mb-md">
              <div class="text-h6 text-weight-medium">💬 Izohlar</div>
              <q-btn
                flat
                dense
                color="primary"
                icon="add_comment"
                label="Izoh qoldirish"
                @click="izohQoldirish"
              />
            </div>

            <div v-if="izohlarYuklanmoqda" class="text-center q-py-md">
              <q-spinner color="primary" size="2em" />
            </div>

            <div v-else-if="izohlar.length > 0" class="q-gutter-md">
              <div
                v-for="izoh in izohlar"
                :key="izoh.id"
                class="izoh-card q-pa-md bg-grey-1 rounded-borders"
              >
                <div class="row items-start">
                  <q-avatar
                    size="40px"
                    color="primary"
                    text-color="white"
                    class="q-mr-md"
                  >
                    <span>{{ izoh.email.charAt(0).toUpperCase() }}</span>
                  </q-avatar>
                  <div class="col">
                    <div class="text-weight-medium">{{ izoh.name }}</div>
                    <div class="text-caption text-grey-7 q-mb-sm">
                      {{ izoh.email }}
                    </div>
                    <div class="text-body2">{{ izoh.body }}</div>
                  </div>
                </div>
              </div>
            </div>

            <div v-else class="text-center text-grey-7 q-py-md">
              Bu postda hali izohlar yo'q. Birinchi bo'lib izoh qoldiring!
            </div>
          </q-card-section>
        </q-card>

        <q-card flat bordered class="q-mt-md" v-if="post">
          <q-card-section>
            <div class="text-weight-medium text-grey-8 q-mb-md">
              Tezkor Amallar
            </div>
            <div class="row q-col-gutter-sm">
              <div class="col-6">
                <q-btn
                  unelevated
                  color="primary"
                  icon="add"
                  label="Yangi Yaratish"
                  @click="$router.push({ name: 'create' })"
                  class="full-width"
                />
              </div>
              <div class="col-6">
                <q-btn
                  outline
                  color="primary"
                  icon="list"
                  label="Barchasini Ko'rish"
                  @click="$router.push({ name: 'posts' })"
                  class="full-width"
                />
              </div>
            </div>
          </q-card-section>
        </q-card>
      </div>
    </div>

    <q-dialog v-model="izohDialogi" persistent>
      <q-card style="min-width: 500px">
        <q-card-section>
          <div class="text-h6">💬 Izoh qoldirish</div>
        </q-card-section>

        <q-card-section class="q-gutter-md">
          <q-input
            v-model="izohForma.name"
            outlined
            label="Ismingiz *"
            :rules="[(val) => (val && val.length > 0) || 'Ism majburiy']"
          />
          <q-input
            v-model="izohForma.email"
            outlined
            label="Email *"
            type="email"
            :rules="[
              (val) => (val && val.length > 0) || 'Email majburiy',
              (val) => /.+@.+\..+/.test(val) || 'Email noto\'g\'ri formatda',
            ]"
          />
          <q-input
            v-model="izohForma.body"
            outlined
            type="textarea"
            label="Izoh matni *"
            rows="4"
            :rules="[(val) => (val && val.length > 0) || 'Izoh matni majburiy']"
          />
        </q-card-section>

        <q-card-actions align="right">
          <q-btn flat label="Bekor qilish" color="grey" v-close-popup />
          <q-btn
            unelevated
            label="Yuborish"
            color="primary"
            @click="izohYuborish"
            :loading="izohYuborilmoqda"
          />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useRouter, useRoute } from "vue-router";
import { useQuasar } from "quasar";
import { getPostById, postOchirish } from "../services/postService";
import { getPostIzohlari, izohYaratish } from "../services/commentService";

const router = useRouter();
const route = useRoute();
const $q = useQuasar();

const yuklanmoqda = ref(true);
const post = ref(null);
const postId = computed(() => route.params.id);

const izohlar = ref([]);
const izohlarYuklanmoqda = ref(false);
const izohDialogi = ref(false);
const izohYuborilmoqda = ref(false);
const izohForma = ref({
  name: "",
  email: "",
  body: "",
});

const postniYuklash = async () => {
  yuklanmoqda.value = true;
  try {
    const malumot = await getPostById(postId.value);
    post.value = malumot;

    // Izohlarni yuklash
    await izohlarniYuklash();
  } catch (error) {
    $q.notify({
      type: "negative",
      message: "Postni yuklashda xatolik",
      caption: error.message,
    });
    post.value = null;
  } finally {
    yuklanmoqda.value = false;
  }
};

const izohlarniYuklash = async () => {
  try {
    izohlarYuklanmoqda.value = true;
    izohlar.value = await getPostIzohlari(postId.value);
  } catch (error) {
    console.error("Izohlarni yuklashda xatolik:", error);
    izohlar.value = [];
  } finally {
    izohlarYuklanmoqda.value = false;
  }
};

const izohQoldirish = () => {
  izohForma.value = {
    name: "",
    email: "",
    body: "",
  };
  izohDialogi.value = true;
};

const izohYuborish = async () => {
  if (
    !izohForma.value.name ||
    !izohForma.value.email ||
    !izohForma.value.body
  ) {
    $q.notify({
      type: "warning",
      message: "Barcha maydonlarni to'ldiring",
    });
    return;
  }

  try {
    izohYuborilmoqda.value = true;
    await izohYaratish({
      postId: postId.value,
      ...izohForma.value,
    });

    $q.notify({
      type: "positive",
      message: "Izoh muvaffaqiyatli qo'shildi!",
      icon: "check_circle",
    });

    izohDialogi.value = false;
    await izohlarniYuklash();
  } catch (error) {
    $q.notify({
      type: "negative",
      message: "Izoh qo'shishda xatolik",
      caption: error.message,
    });
  } finally {
    izohYuborilmoqda.value = false;
  }
};

const vaqtFormatlash = (vaqtSatri) => {
  const vaqt = new Date(vaqtSatri);
  return vaqt.toLocaleString("uz-UZ", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const postniTahrirlash = () => {
  router.push({ name: "edit", params: { id: postId.value } });
};

const ochirishTasdiqlash = () => {
  $q.dialog({
    title: "O'chirishni Tasdiqlash",
    message: `"${post.value.title}" postini o'chirishni xohlaysizmi? Bu amalni bekor qilib bo'lmaydi.`,
    cancel: true,
    persistent: true,
    color: "negative",
    ok: {
      label: "O'chirish",
      color: "negative",
      unelevated: true,
    },
  }).onOk(async () => {
    await postniOchirish();
  });
};

const postniOchirish = async () => {
  $q.loading.show({ message: "Post o'chirilmoqda..." });
  try {
    await postOchirish(postId.value);
    $q.notify({
      type: "positive",
      message: "Post muvaffaqiyatli o'chirildi",
      icon: "check_circle",
    });
    router.push({ name: "posts" });
  } catch (error) {
    $q.notify({
      type: "negative",
      message: "Postni o'chirishda xatolik",
      caption: error.message,
    });
  } finally {
    $q.loading.hide();
  }
};

const postniUlashish = () => {
  const url = window.location.href;

  if (navigator.share) {
    navigator
      .share({
        title: post.value.title,
        text: post.value.body,
        url: url,
      })
      .catch(() => {
        bufergatNusxalash(url);
      });
  } else {
    bufergatNusxalash(url);
  }
};

const bufergatNusxalash = (matn) => {
  navigator.clipboard
    .writeText(matn)
    .then(() => {
      $q.notify({
        type: "positive",
        message: "Havola buferga nusxalandi!",
        icon: "link",
      });
    })
    .catch(() => {
      $q.notify({
        type: "negative",
        message: "Havolani nusxalashda xatolik",
      });
    });
};

onMounted(() => {
  postniYuklash();
});
</script>

<style scoped>
.bg-gradient-primary {
  background: linear-gradient(135deg, #1976d2 0%, #1565c0 100%);
}

.izoh-card {
  border-left: 3px solid var(--q-primary);
  transition: all 0.3s ease;
}

.izoh-card:hover {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}
</style>
