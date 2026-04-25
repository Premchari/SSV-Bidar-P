export const portfolioCategories = [
  'Weddings',
  'Pre-wedding',
  'Events',
  'Portraits',
  'Maternity',
  'Baby',
  'Drone',
  'Services'
];

export const serviceOptions = [
  'Pre-Wedding Shoot',
  'Post-Wedding Shoot',
  'Cinematic Videography',
  'Candid Photography',
  'Drone Shooting',
  'LED Screen Display',
  'Maternity Shoot',
  'Baby Shoot',
  'Baby Props Studio',
  'Indoor & Outdoor Shooting'
];

const portfolioKey = 'ssv-owner-portfolio-photos';
const serviceKey = 'ssv-owner-service-photos';

const readItems = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key) || '[]');
  } catch {
    return [];
  }
};

const writeItems = (key, items) => {
  localStorage.setItem(key, JSON.stringify(items));
};

export const getPortfolioPhotos = () => readItems(portfolioKey);

export const getServicePhotos = () => readItems(serviceKey);

export const savePortfolioPhoto = (photo) => {
  const nextPhotos = [photo, ...getPortfolioPhotos()];
  writeItems(portfolioKey, nextPhotos);
  return nextPhotos;
};

export const saveServicePhoto = (photo) => {
  const nextPhotos = [photo, ...getServicePhotos()];
  writeItems(serviceKey, nextPhotos);
  return nextPhotos;
};

export const deletePortfolioPhoto = (id) => {
  const nextPhotos = getPortfolioPhotos().filter((photo) => photo.id !== id);
  writeItems(portfolioKey, nextPhotos);
  return nextPhotos;
};

export const deleteServicePhoto = (id) => {
  const nextPhotos = getServicePhotos().filter((photo) => photo.id !== id);
  writeItems(serviceKey, nextPhotos);
  return nextPhotos;
};

export const readFileAsDataUrl = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const image = new Image();
      image.onload = () => {
        const maxSize = 1400;
        const scale = Math.min(1, maxSize / Math.max(image.width, image.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(image.width * scale);
        canvas.height = Math.round(image.height * scale);

        const context = canvas.getContext('2d');
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      image.onerror = () => reject(new Error('Please choose a valid image file.'));
      image.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
