<template>
  <q-layout view="hHh lpR fFf">
    <q-header elevated class="bg-gradient-header">
      <q-toolbar>
        <q-btn
          flat
          dense
          round
          icon="menu"
          @click="drawer = !drawer"
          aria-label="Menyu"
        />

        <q-toolbar-title>
          <div class="flex items-center">
            <q-icon name="apps" size="28px" class="q-mr-sm" />
            <span class="text-weight-bold">JSONPlaceholder CRUD</span>
          </div>
        </q-toolbar-title>

        <q-btn
          flat
          dense
          round
          icon="refresh"
          @click="malumotlarniYangilash"
          aria-label="Yangilash"
        >
          <q-tooltip>Ma'lumotlarni yangilash</q-tooltip>
        </q-btn>
      </q-toolbar>
    </q-header>

    <q-drawer
      v-model="drawer"
      show-if-above
      :width="280"
      :breakpoint="768"
      bordered
      class="bg-grey-1"
    >
      <q-scroll-area class="fit">
        <div class="q-pa-md bg-primary text-white">
          <div class="text-h6 text-weight-bold">Navigatsiya</div>
          <div class="text-caption">Barcha bo'limlar</div>
        </div>

        <q-list padding>
          <q-item-label header class="text-weight-bold text-grey-8 q-mt-md">
            <div class="row items-center q-gutter-xs">
              <FileText :size="18" :stroke-width="2" />
              <span>Postlar</span>
            </div>
          </q-item-label>

          <q-item
            clickable
            v-ripple
            :active="$route.name === 'posts'"
            @click="$router.push({ name: 'posts' })"
            class="menu-item"
          >
            <q-item-section avatar>
              <q-icon name="article" />
            </q-item-section>
            <q-item-section>
              <q-item-label>Barcha Postlar</q-item-label>
              <q-item-label caption
                >{{ statistika.postlar }} ta post</q-item-label
              >
            </q-item-section>
          </q-item>

          <q-item
            clickable
            v-ripple
            :active="$route.name === 'create'"
            @click="$router.push({ name: 'create' })"
            class="menu-item"
          >
            <q-item-section avatar>
              <q-icon name="add_circle" />
            </q-item-section>
            <q-item-section>
              <q-item-label>Post Yaratish</q-item-label>
            </q-item-section>
          </q-item>

          <q-separator spaced />

          <q-item-label header class="text-weight-bold text-grey-8">
            <div class="row items-center q-gutter-xs">
              <Users :size="18" :stroke-width="2" />
              <span>Foydalanuvchilar</span>
            </div>
          </q-item-label>

          <q-item
            clickable
            v-ripple
            :active="$route.name === 'users'"
            @click="$router.push({ name: 'users' })"
            class="menu-item"
          >
            <q-item-section avatar>
              <q-icon name="group" />
            </q-item-section>
            <q-item-section>
              <q-item-label>Foydalanuvchilar</q-item-label>
              <q-item-label caption
                >{{ statistika.foydalanuvchilar }} ta</q-item-label
              >
            </q-item-section>
          </q-item>

          <q-separator spaced />

          <q-item-label header class="text-weight-bold text-grey-8">
            <div class="row items-center q-gutter-xs">
              <CheckSquare :size="18" :stroke-width="2" />
              <span>Topshiriqlar</span>
            </div>
          </q-item-label>

          <q-item
            clickable
            v-ripple
            :active="$route.name === 'todos'"
            @click="$router.push({ name: 'todos' })"
            class="menu-item"
          >
            <q-item-section avatar>
              <q-icon name="task" />
            </q-item-section>
            <q-item-section>
              <q-item-label>Topshiriqlar</q-item-label>
              <q-item-label caption
                >{{ statistika.todolar }} ta todo</q-item-label
              >
            </q-item-section>
          </q-item>

          <q-separator spaced />

          <q-item-label header class="text-weight-bold text-grey-8">
            <div class="row items-center q-gutter-xs">
              <Camera :size="18" :stroke-width="2" />
              <span>Media</span>
            </div>
          </q-item-label>

          <q-item
            clickable
            v-ripple
            :active="$route.name === 'albums'"
            @click="$router.push({ name: 'albums' })"
            class="menu-item"
          >
            <q-item-section avatar>
              <q-icon name="photo_album" />
            </q-item-section>
            <q-item-section>
              <q-item-label>Albumlar</q-item-label>
              <q-item-label caption
                >{{ statistika.albumlar }} ta album</q-item-label
              >
            </q-item-section>
          </q-item>

          <q-item
            clickable
            v-ripple
            :active="$route.name === 'photos'"
            @click="$router.push({ name: 'photos' })"
            class="menu-item"
          >
            <q-item-section avatar>
              <q-icon name="photo" />
            </q-item-section>
            <q-item-section>
              <q-item-label>Rasmlar</q-item-label>
              <q-item-label caption>5000 ta rasm</q-item-label>
            </q-item-section>
          </q-item>

          <q-separator spaced class="q-my-md" />

          <q-item class="q-mx-sm">
            <q-item-section>
              <q-card flat bordered class="bg-blue-1">
                <q-card-section class="q-pa-sm">
                  <div
                    class="text-caption text-weight-medium text-grey-8 q-mb-xs"
                  >
                    <div class="row items-center q-gutter-xs">
                      <BarChart3 :size="16" :stroke-width="2" />
                      <span>Umumiy statistika</span>
                    </div>
                  </div>
                  <div class="row q-col-gutter-xs text-caption">
                    <div class="col-6">
                      <div class="text-grey-7">Postlar:</div>
                      <div class="text-weight-bold">
                        {{ statistika.postlar }}
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="text-grey-7">Todolar:</div>
                      <div class="text-weight-bold">
                        {{ statistika.todolar }}
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="text-grey-7">Users:</div>
                      <div class="text-weight-bold">
                        {{ statistika.foydalanuvchilar }}
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="text-grey-7">Albumlar:</div>
                      <div class="text-weight-bold">
                        {{ statistika.albumlar }}
                      </div>
                    </div>
                  </div>
                </q-card-section>
              </q-card>
            </q-item-section>
          </q-item>
        </q-list>
      </q-scroll-area>
    </q-drawer>

    <q-page-container>
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in" appear>
          <component :is="Component" />
        </transition>
      </router-view>
    </q-page-container>

    <q-footer elevated class="bg-grey-9 text-white q-pa-sm">
      <div class="row items-center justify-center text-caption">
        <span>© 2026 JSONPlaceholder CRUD App • Vue 3 + Quasar Framework</span>
      </div>
    </q-footer>
  </q-layout>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useQuasar } from "quasar";
import { useRouter } from "vue-router";
import {
  FileText,
  Users,
  CheckSquare,
  Camera,
  BarChart3,
} from "lucide-vue-next";
import { getPostlar } from "./services/postService";
import { getFoydalanuvchilar } from "./services/userService";
import { getTodolar } from "./services/todoService";
import { getAlbumlar } from "./services/albumService";

const $q = useQuasar();
const router = useRouter();
const drawer = ref(false);
const statistika = ref({
  postlar: 0,
  foydalanuvchilar: 0,
  todolar: 0,
  albumlar: 0,
});

const statistikaniYangilash = async () => {
  try {
    const [postlar, foydalanuvchilar, todolar, albumlar] = await Promise.all([
      getPostlar(),
      getFoydalanuvchilar(),
      getTodolar(),
      getAlbumlar(),
    ]);

    statistika.value = {
      postlar: postlar.length,
      foydalanuvchilar: foydalanuvchilar.length,
      todolar: todolar.length,
      albumlar: albumlar.length,
    };
  } catch (error) {
    console.error("Statistikani olishda xatolik:", error);
  }
};

const malumotlarniYangilash = async () => {
  $q.loading.show({ message: "Ma'lumotlar yangilanmoqda..." });
  try {
    await statistikaniYangilash();
    $q.notify({
      type: "positive",
      message: "Ma'lumotlar yangilandi",
      icon: "check_circle",
    });
  } catch (error) {
    $q.notify({
      type: "negative",
      message: "Xatolik yuz berdi",
    });
  } finally {
    $q.loading.hide();
  }
};

onMounted(() => {
  statistikaniYangilash();

  router.afterEach(() => {
    setTimeout(() => {
      statistikaniYangilash();
    }, 500);
  });
});
</script>

<style scoped>
.bg-gradient-header {
  background: linear-gradient(135deg, #1976d2 0%, #1565c0 100%);
}

.fade-enter-active,
.fade-leave-active {
  transition:
    opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1),
    transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.fade-enter-from {
  opacity: 0;
  transform: translateY(12px);
}

.fade-leave-to {
  opacity: 0;
  transform: translateY(-12px);
}

::v-deep(.q-drawer) {
  box-shadow: 2px 0 12px rgba(0, 0, 0, 0.08);
}

.menu-item {
  transition: all 0.2s ease;
  border-radius: 8px;
  margin: 4px 8px;
}

.menu-item:hover {
  background: rgba(25, 118, 210, 0.05);
  transform: translateX(4px);
}

::v-deep(.q-item.q-router-link--active) {
  color: var(--q-primary);
  background: rgba(25, 118, 210, 0.12);
  font-weight: 600;
}

::v-deep(.q-item.q-router-link--active .q-icon) {
  color: var(--q-primary);
}

::v-deep(.q-scrollarea__thumb) {
  background: rgba(0, 0, 0, 0.2);
  border-radius: 4px;
}

::v-deep(.q-scrollarea__thumb:hover) {
  background: rgba(0, 0, 0, 0.3);
}
</style>
