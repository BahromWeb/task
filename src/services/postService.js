import { storageService } from "./storageService";

const API_BASE_URL = "https://jsonplaceholder.typicode.com";
const STORAGE_KEY = "postlar_malumoti";
const CACHE_DAVOMIYLIGI = 5 * 60 * 1000;

const keshYaroqlimi = () => {
  const oxirgiYuklash = storageService.get("oxirgi_yuklash_vaqti");
  if (!oxirgiYuklash) return false;
  return Date.now() - oxirgiYuklash < CACHE_DAVOMIYLIGI;
};

export const getPostlar = async () => {
  try {
    const mahalliyPostlar = storageService.get(STORAGE_KEY) || [];

    if (mahalliyPostlar.length > 0 && keshYaroqlimi()) {
      return mahalliyPostlar;
    }

    const response = await fetch(`${API_BASE_URL}/posts`);
    if (!response.ok) {
      throw new Error(`HTTP xatolik! holat: ${response.status}`);
    }

    const apiPostlar = await response.json();

    storageService.set(STORAGE_KEY, apiPostlar);
    storageService.set("oxirgi_yuklash_vaqti", Date.now());

    return apiPostlar;
  } catch (error) {
    console.error("Postlarni yuklashda xatolik:", error);
    const keshlanganPostlar = storageService.get(STORAGE_KEY);
    if (keshlanganPostlar && keshlanganPostlar.length > 0) {
      console.warn(
        "API xatoligi tufayli keshlangan ma'lumotdan foydalanilmoqda",
      );
      return keshlanganPostlar;
    }
    return [];
  }
};

export const getPostById = async (id) => {
  const postlar = await getPostlar();
  const post = postlar.find((p) => p.id === parseInt(id));

  if (post) {
    return post;
  }

  try {
    const response = await fetch(`${API_BASE_URL}/posts/${id}`);
    if (!response.ok) throw new Error("Post topilmadi");
    return await response.json();
  } catch (error) {
    console.error("Postni yuklashda xatolik:", error);
    throw error;
  }
};

export const postYaratish = async (postMalumoti) => {
  if (!postMalumoti.title || !postMalumoti.body) {
    throw new Error("Sarlavha va matn majburiy");
  }

  try {
    const postlar = await getPostlar();

    const maksId =
      postlar.length > 0 ? Math.max(...postlar.map((p) => p.id)) : 0;

    const yangPost = {
      id: maksId + 1,
      userId: 1,
      title: postMalumoti.title.trim(),
      body: postMalumoti.body.trim(),
      createdAt: new Date().toISOString(),
      isLocal: true,
    };

    const yangilanganPostlar = [yangPost, ...postlar];
    storageService.set(STORAGE_KEY, yangilanganPostlar);

    return yangPost;
  } catch (error) {
    console.error("Post yaratishda xatolik:", error);
    throw new Error("Post yaratish amalga oshmadi. Qaytadan urinib ko'ring.");
  }
};

export const postYangilash = async (id, postMalumoti) => {
  try {
    const postlar = await getPostlar();
    const index = postlar.findIndex((p) => p.id === parseInt(id));

    if (index === -1) {
      throw new Error("Post topilmadi");
    }

    const yangilanganPost = {
      ...postlar[index],
      title: postMalumoti.title.trim(),
      body: postMalumoti.body.trim(),
      updatedAt: new Date().toISOString(),
    };

    postlar[index] = yangilanganPost;
    storageService.set(STORAGE_KEY, postlar);

    return yangilanganPost;
  } catch (error) {
    console.error("Postni yangilashda xatolik:", error);
    throw new Error("Post yangilash amalga oshmadi");
  }
};

export const postOchirish = async (id) => {
  try {
    const postlar = await getPostlar();
    const postId = parseInt(id);

    const postMavjud = postlar.some((p) => p.id === postId);
    if (!postMavjud) {
      throw new Error("Post topilmadi");
    }

    const filtrlangan = postlar.filter((p) => p.id !== postId);
    storageService.set(STORAGE_KEY, filtrlangan);

    return true;
  } catch (error) {
    console.error("Postni o'chirishda xatolik:", error);
    throw new Error(error.message || "Post o'chirish amalga oshmadi");
  }
};

export const postlarniQidirish = async (sorov) => {
  const postlar = await getPostlar();
  const kichikSorov = sorov.toLowerCase();

  return postlar.filter(
    (post) =>
      post.title.toLowerCase().includes(kichikSorov) ||
      post.body.toLowerCase().includes(kichikSorov),
  );
};

export const sahifaliPostlar = async (sahifa = 1, sahifaHajmi = 10) => {
  const postlar = await getPostlar();
  const boshlanishIndeksi = (sahifa - 1) * sahifaHajmi;
  const tugashIndeksi = boshlanishIndeksi + sahifaHajmi;

  return {
    data: postlar.slice(boshlanishIndeksi, tugashIndeksi),
    jami: postlar.length,
    jorySahifa: sahifa,
    sahifaHajmi,
    jamiSahifalar: Math.ceil(postlar.length / sahifaHajmi),
  };
};

export const apiMalumotiniTiklash = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/posts`);
    if (!response.ok) {
      throw new Error(`Postlarni yuklash amalga oshmadi: ${response.status}`);
    }

    const apiPostlar = await response.json();

    storageService.set(STORAGE_KEY, apiPostlar);
    storageService.set("oxirgi_yuklash_vaqti", Date.now());

    return apiPostlar;
  } catch (error) {
    console.error("Ma'lumotni tiklashda xatolik:", error);
    throw new Error(
      "API dan ma'lumotni tiklash amalga oshmadi. Ulanishni tekshiring.",
    );
  }
};
