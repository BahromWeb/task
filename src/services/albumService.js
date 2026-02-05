import { storageService } from "./storageService";

const API_BASE_URL = "https://jsonplaceholder.typicode.com";
const STORAGE_KEY = "albumlar_malumoti";
const CACHE_DAVOMIYLIGI = 10 * 60 * 1000;

const keshYaroqlimi = () => {
  const oxirgiYuklash = storageService.get("albums_oxirgi_yuklash");
  if (!oxirgiYuklash) return false;
  return Date.now() - oxirgiYuklash < CACHE_DAVOMIYLIGI;
};

export const getAlbumlar = async () => {
  try {
    const mahalliyAlbumlar = storageService.get(STORAGE_KEY) || [];

    if (mahalliyAlbumlar.length > 0 && keshYaroqlimi()) {
      return mahalliyAlbumlar;
    }

    const response = await fetch(`${API_BASE_URL}/albums`);
    if (!response.ok) {
      throw new Error(`HTTP xatolik! holat: ${response.status}`);
    }

    const apiAlbumlar = await response.json();
    storageService.set(STORAGE_KEY, apiAlbumlar);
    storageService.set("albums_oxirgi_yuklash", Date.now());

    return apiAlbumlar;
  } catch (error) {
    console.error("Albumlarni yuklashda xatolik:", error);
    const keshlangan = storageService.get(STORAGE_KEY);
    return keshlangan || [];
  }
};

export const getAlbumById = async (id) => {
  const albumlar = await getAlbumlar();
  const album = albumlar.find((a) => a.id === parseInt(id));

  if (album) {
    return album;
  }

  try {
    const response = await fetch(`${API_BASE_URL}/albums/${id}`);
    if (!response.ok) throw new Error("Album topilmadi");
    return await response.json();
  } catch (error) {
    console.error("Albumni yuklashda xatolik:", error);
    throw error;
  }
};

export const getAlbumRasmlari = async (albumId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/albums/${albumId}/photos`);
    if (!response.ok) throw new Error("Rasmlarni yuklash amalga oshmadi");
    return await response.json();
  } catch (error) {
    console.error("Album rasmlarini yuklashda xatolik:", error);
    return [];
  }
};

export const albumYaratish = async (albumMalumoti) => {
  if (!albumMalumoti.title) {
    throw new Error("Sarlavha majburiy");
  }

  try {
    const albumlar = await getAlbumlar();
    const maksId =
      albumlar.length > 0 ? Math.max(...albumlar.map((a) => a.id)) : 0;

    const yangAlbum = {
      id: maksId + 1,
      userId: albumMalumoti.userId || 1,
      title: albumMalumoti.title.trim(),
      createdAt: new Date().toISOString(),
      isLocal: true,
    };

    const yangilanganAlbumlar = [yangAlbum, ...albumlar];
    storageService.set(STORAGE_KEY, yangilanganAlbumlar);

    return yangAlbum;
  } catch (error) {
    console.error("Album yaratishda xatolik:", error);
    throw error;
  }
};

export const albumYangilash = async (id, albumMalumoti) => {
  try {
    const albumlar = await getAlbumlar();
    const index = albumlar.findIndex((a) => a.id === parseInt(id));

    if (index === -1) {
      throw new Error("Album topilmadi");
    }

    const yangilanganAlbum = {
      ...albumlar[index],
      title: albumMalumoti.title.trim(),
      updatedAt: new Date().toISOString(),
    };

    albumlar[index] = yangilanganAlbum;
    storageService.set(STORAGE_KEY, albumlar);

    return yangilanganAlbum;
  } catch (error) {
    console.error("Albumni yangilashda xatolik:", error);
    throw error;
  }
};

export const albumOchirish = async (id) => {
  try {
    const albumlar = await getAlbumlar();
    const albumId = parseInt(id);

    const albumMavjud = albumlar.some((a) => a.id === albumId);
    if (!albumMavjud) {
      throw new Error("Album topilmadi");
    }

    const filtrlangan = albumlar.filter((a) => a.id !== albumId);
    storageService.set(STORAGE_KEY, filtrlangan);

    return true;
  } catch (error) {
    console.error("Albumni o'chirishda xatolik:", error);
    throw error;
  }
};
