import { createRouter, createWebHistory } from "vue-router";
import PostsList from "../views/PostsList.vue";
import CreatePost from "../views/CreatePost.vue";
import EditPost from "../views/EditPost.vue";
import PostDetail from "../views/PostDetail.vue";
import UsersList from "../views/UsersList.vue";
import UserDetail from "../views/UserDetail.vue";
import TodosList from "../views/TodosList.vue";
import AlbumsList from "../views/AlbumsList.vue";
import AlbumDetail from "../views/AlbumDetail.vue";
import PhotosList from "../views/PhotosList.vue";

const routes = [
  {
    path: "/",
    redirect: "/posts",
  },
  // Posts routes
  {
    path: "/posts",
    name: "posts",
    component: PostsList,
    meta: { title: "Barcha Postlar", icon: "article" },
  },
  {
    path: "/posts/create",
    name: "create",
    component: CreatePost,
    meta: { title: "Post Yaratish" },
  },
  {
    path: "/posts/:id/edit",
    name: "edit",
    component: EditPost,
    meta: { title: "Postni Tahrirlash" },
  },
  {
    path: "/posts/:id",
    name: "detail",
    component: PostDetail,
    meta: { title: "Post Tafsilotlari" },
  },
  // Users routes
  {
    path: "/users",
    name: "users",
    component: UsersList,
    meta: { title: "Foydalanuvchilar", icon: "group" },
  },
  {
    path: "/users/:id",
    name: "user-detail",
    component: UserDetail,
    meta: { title: "Foydalanuvchi Tafsilotlari" },
  },
  // Todos routes
  {
    path: "/todos",
    name: "todos",
    component: TodosList,
    meta: { title: "Topshiriqlar", icon: "task" },
  },
  // Albums routes
  {
    path: "/albums",
    name: "albums",
    component: AlbumsList,
    meta: { title: "Albumlar", icon: "photo_album" },
  },
  {
    path: "/albums/:id",
    name: "album-detail",
    component: AlbumDetail,
    meta: { title: "Album Tafsilotlari" },
  },
  // Photos routes
  {
    path: "/photos",
    name: "photos",
    component: PhotosList,
    meta: { title: "Rasmlar Galereyasi", icon: "photo" },
  },
  {
    path: "/:pathMatch(.*)*",
    redirect: "/posts",
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  document.title = to.meta.title
    ? `${to.meta.title} - JSONPlaceholder CRUD App`
    : "JSONPlaceholder CRUD App";
  next();
});

export default router;
