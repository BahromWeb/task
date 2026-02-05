import { storageService } from "./storageService";

const API_BASE_URL = "https://jsonplaceholder.typicode.com";
const STORAGE_KEY = "izohlar_malumoti";
const CACHE_DAVOMIYLIGI = 5 * 60 * 1000;

const keshYaroqlimi = () => {
  const oxirgiYuklash = storageService.get("comments_oxirgi_yuklash");
  if (!oxirgiYuklash) return false;
  return Date.now() - oxirgiYuklash < CACHE_DAVOMIYLIGI;
};

export const getIzohlar = async () => {
  try {
    const mahalliyIzohlar = storageService.get(STORAGE_KEY) || [];

    if (mahalliyIzohlar.length > 0 && keshYaroqlimi()) {
      return mahalliyIzohlar;
    }

    const response = await fetch(`${API_BASE_URL}/comments`);
    if (!response.ok) {
      throw new Error(`HTTP xatolik! holat: ${response.status}`);
    }

    const apiIzohlar = await response.json();
    storageService.set(STORAGE_KEY, apiIzohlar);
    storageService.set("comments_oxirgi_yuklash", Date.now());

    return apiIzohlar;
  } catch (error) {
    console.error("Izohlarni yuklashda xatolik:", error);
    const keshlangan = storageService.get(STORAGE_KEY);
    return keshlangan || [];
  }
};

export const getPostIzohlari = async (postId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/posts/${postId}/comments`);
    if (!response.ok) throw new Error("Izohlarni yuklash amalga oshmadi");
    return await response.json();
  } catch (error) {
    console.error("Post izohlarini yuklashda xatolik:", error);
    return [];
  }
};

export const getIzohById = async (id) => {
  const izohlar = await getIzohlar();
  const izoh = izohlar.find((i) => i.id === parseInt(id));

  if (izoh) {
    return izoh;
  }

  try {
    const response = await fetch(`${API_BASE_URL}/comments/${id}`);
    if (!response.ok) throw new Error("Izoh topilmadi");
    return await response.json();
  } catch (error) {
    console.error("Izohni yuklashda xatolik:", error);
    throw error;
  }
};

export const izohYaratish = async (izohMalumoti) => {
  if (!izohMalumoti.name || !izohMalumoti.email || !izohMalumoti.body) {
    throw new Error("Barcha maydonlar majburiy");
  }

  try {
    const response = await fetch(`${API_BASE_URL}/comments`, {
      method: "POST",
      body: JSON.stringify(izohMalumoti),
      headers: {
        "Content-type": "application/json; charset=UTF-8",
      },
    });

    if (!response.ok) throw new Error("Izoh yaratish amalga oshmadi");
    return await response.json();
  } catch (error) {
    console.error("Izoh yaratishda xatolik:", error);
    throw error;
  }
};

export const izohYangilash = async (id, izohMalumoti) => {
  try {
    const response = await fetch(`${API_BASE_URL}/comments/${id}`, {
      method: "PUT",
      body: JSON.stringify(izohMalumoti),
      headers: {
        "Content-type": "application/json; charset=UTF-8",
      },
    });

    if (!response.ok) throw new Error("Izoh yangilash amalga oshmadi");
    return await response.json();
  } catch (error) {
    console.error("Izohni yangilashda xatolik:", error);
    throw error;
  }
};

export const izohOchirish = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/comments/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) throw new Error("Izoh o'chirish amalga oshmadi");
    return true;
  } catch (error) {
    console.error("Izohni o'chirishda xatolik:", error);
    throw error;
  }
};
