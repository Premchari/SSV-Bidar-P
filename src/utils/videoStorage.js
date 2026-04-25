const dbName = 'ssv-studio-media';
const dbVersion = 1;
const storeName = 'videos';

const openDatabase = () =>
  new Promise((resolve, reject) => {
    const request = indexedDB.open(dbName, dbVersion);

    request.onupgradeneeded = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains(storeName)) {
        database.createObjectStore(storeName, { keyPath: 'id' });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });

const runTransaction = async (mode, action) => {
  const database = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = database.transaction(storeName, mode);
    const store = transaction.objectStore(storeName);
    const request = action(store);

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
    transaction.oncomplete = () => database.close();
    transaction.onerror = () => {
      database.close();
      reject(transaction.error);
    };
  });
};

export const getStudioVideos = async () => {
  const videos = await runTransaction('readonly', (store) => store.getAll());
  return videos.sort((a, b) => b.createdAt - a.createdAt);
};

export const saveStudioVideo = async (video) => {
  await runTransaction('readwrite', (store) => store.put(video));
  return getStudioVideos();
};

export const deleteStudioVideo = async (id) => {
  await runTransaction('readwrite', (store) => store.delete(id));
  return getStudioVideos();
};

export const getVideoSource = (video) => {
  if (video.type === 'url') {
    return video.url;
  }

  if (video.file instanceof Blob) {
    return URL.createObjectURL(video.file);
  }

  if (video.fileData) {
    return URL.createObjectURL(new Blob([video.fileData], { type: video.fileType || 'video/mp4' }));
  }

  return '';
};
