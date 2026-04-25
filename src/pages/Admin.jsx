import React, { useEffect, useState } from 'react';
import { ImagePlus, Lock, LogOut, Trash2, UploadCloud, Video } from 'lucide-react';
import {
  deletePortfolioPhoto,
  deleteServicePhoto,
  getPortfolioPhotos,
  getServicePhotos,
  portfolioCategories,
  readFileAsDataUrl,
  savePortfolioPhoto,
  saveServicePhoto,
  serviceOptions
} from '../utils/studioStorage';
import { deleteStudioVideo, getStudioVideos, saveStudioVideo } from '../utils/videoStorage';

const emptyPortfolio = {
  title: '',
  category: portfolioCategories[0],
  file: null
};

const emptyService = {
  title: '',
  service: serviceOptions[0],
  file: null
};

const emptyPortfolioVideo = {
  title: '',
  category: portfolioCategories[0],
  file: null
};

const emptyServiceVideo = {
  title: '',
  service: serviceOptions[0],
  file: null
};

const adminUsername = 'ssvadmin';
const adminPassword = 'SSV@2026';
const adminSessionKey = 'ssv-admin-authenticated';

const Admin = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(() => localStorage.getItem(adminSessionKey) === 'true');
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [portfolioForm, setPortfolioForm] = useState(emptyPortfolio);
  const [serviceForm, setServiceForm] = useState(emptyService);
  const [portfolioVideoForm, setPortfolioVideoForm] = useState(emptyPortfolioVideo);
  const [serviceVideoForm, setServiceVideoForm] = useState(emptyServiceVideo);
  const [portfolioPhotos, setPortfolioPhotos] = useState(() => getPortfolioPhotos());
  const [servicePhotos, setServicePhotos] = useState(() => getServicePhotos());
  const [videos, setVideos] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    let isMounted = true;
    getStudioVideos().then((savedVideos) => {
      if (isMounted) {
        setVideos(savedVideos);
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  const handleLogin = (event) => {
    event.preventDefault();
    if (loginForm.username === adminUsername && loginForm.password === adminPassword) {
      localStorage.setItem(adminSessionKey, 'true');
      setIsAuthenticated(true);
      setMessage('');
      return;
    }

    setMessage('Invalid username or password.');
  };

  const handleLogout = () => {
    localStorage.removeItem(adminSessionKey);
    setIsAuthenticated(false);
    setLoginForm({ username: '', password: '' });
    setMessage('');
  };

  const addPortfolioPhoto = async (event) => {
    event.preventDefault();
    if (!portfolioForm.title || !portfolioForm.file) {
      setMessage('Add a title and choose a portfolio photo.');
      return;
    }

    try {
      const url = await readFileAsDataUrl(portfolioForm.file);
      const nextPhotos = savePortfolioPhoto({
        id: `portfolio-${Date.now()}`,
        title: portfolioForm.title,
        category: portfolioForm.category,
        url
      });
      setPortfolioPhotos(nextPhotos);
      setPortfolioForm(emptyPortfolio);
      event.target.reset();
      setMessage('Portfolio photo added.');
    } catch {
      setMessage('Photo could not be saved. Try a smaller image or remove old uploads.');
    }
  };

  const addServicePhoto = async (event) => {
    event.preventDefault();
    if (!serviceForm.title || !serviceForm.file) {
      setMessage('Add a title and choose a service photo.');
      return;
    }

    try {
      const url = await readFileAsDataUrl(serviceForm.file);
      const nextPhotos = saveServicePhoto({
        id: `service-${Date.now()}`,
        title: serviceForm.title,
        service: serviceForm.service,
        url
      });
      setServicePhotos(nextPhotos);
      setServiceForm(emptyService);
      event.target.reset();
      setMessage('Service photo added.');
    } catch {
      setMessage('Photo could not be saved. Try a smaller image or remove old uploads.');
    }
  };

  const removePortfolioPhoto = (id) => {
    setPortfolioPhotos(deletePortfolioPhoto(id));
    setMessage('Portfolio photo removed.');
  };

  const removeServicePhoto = (id) => {
    setServicePhotos(deleteServicePhoto(id));
    setMessage('Service photo removed.');
  };

  const readFileAsArrayBuffer = async (file) => {
    if (!file || typeof file.arrayBuffer !== 'function') {
      throw new Error('Invalid video file.');
    }
    return await file.arrayBuffer();
  };

  const addPortfolioVideo = async (event) => {
    event.preventDefault();
    if (!portfolioVideoForm.title || !portfolioVideoForm.file) {
      setMessage('Add a title and choose a portfolio video.');
      return;
    }

    try {
      const fileData = await readFileAsArrayBuffer(portfolioVideoForm.file);
      const nextVideos = await saveStudioVideo({
        id: `portfolio-video-${Date.now()}`,
        title: portfolioVideoForm.title,
        category: portfolioVideoForm.category,
        placement: 'portfolio',
        type: 'file',
        fileData,
        fileType: portfolioVideoForm.file.type,
        fileName: portfolioVideoForm.file.name,
        createdAt: Date.now()
      });
      setVideos(nextVideos);
      setPortfolioVideoForm(emptyPortfolioVideo);
      event.target.reset();
      setMessage('Portfolio video added.');
    } catch (error) {
      console.error('Portfolio video save failed:', error);
      setMessage('Video could not be saved. Try a shorter/compressed video.');
    }
  };

  const addServiceVideo = async (event) => {
    event.preventDefault();
    if (!serviceVideoForm.title || !serviceVideoForm.file) {
      setMessage('Add a title and choose a service video.');
      return;
    }

    try {
      const fileData = await readFileAsArrayBuffer(serviceVideoForm.file);
      const nextVideos = await saveStudioVideo({
        id: `service-video-${Date.now()}`,
        title: serviceVideoForm.title,
        service: serviceVideoForm.service,
        placement: 'service',
        type: 'file',
        fileData,
        fileType: serviceVideoForm.file.type,
        fileName: serviceVideoForm.file.name,
        createdAt: Date.now()
      });
      setVideos(nextVideos);
      setServiceVideoForm(emptyServiceVideo);
      event.target.reset();
      setMessage('Service video added.');
    } catch (error) {
      console.error('Service video save failed:', error);
      setMessage('Video could not be saved. Try a shorter/compressed video.');
    }
  };

  const removeVideo = async (id) => {
    setVideos(await deleteStudioVideo(id));
    setMessage('Video removed.');
  };

  if (!isAuthenticated) {
    return (
      <div className="pt-32 pb-24 bg-primary min-h-screen">
        <div className="container mx-auto px-6">
          <div className="max-w-xl mx-auto border border-white/10 bg-white/[0.04] p-8 md:p-10 shadow-2xl shadow-black/30">
            <div className="flex items-center gap-3 mb-8">
              <div className="h-12 w-12 border border-accent/40 bg-accent/10 flex items-center justify-center text-accent">
                <Lock />
              </div>
              <div>
                <span className="text-accent uppercase tracking-[0.35em] text-xs font-bold">Studio Owner</span>
                <h1 className="text-3xl font-serif text-white mt-1">Admin Login</h1>
              </div>
            </div>

            {message && (
              <div className="mb-6 border border-red-500/30 bg-red-500/10 px-5 py-4 text-red-300 text-sm uppercase tracking-widest">
                {message}
              </div>
            )}

            <form onSubmit={handleLogin}>
              <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Username</label>
              <input
                type="text"
                value={loginForm.username}
                onChange={(event) => setLoginForm({ ...loginForm, username: event.target.value })}
                className="w-full bg-black/30 border border-white/10 px-4 py-3 text-white mb-5 focus:border-accent outline-none"
                placeholder="Enter username"
                autoComplete="username"
              />

              <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Password</label>
              <input
                type="password"
                value={loginForm.password}
                onChange={(event) => setLoginForm({ ...loginForm, password: event.target.value })}
                className="w-full bg-black/30 border border-white/10 px-4 py-3 text-white mb-6 focus:border-accent outline-none"
                placeholder="Enter password"
                autoComplete="current-password"
              />

              <button type="submit" className="btn-primary w-full">Login</button>
            </form>

            <p className="text-gray-500 text-xs leading-relaxed mt-6">
              Default login: username <span className="text-gray-300">ssvadmin</span>, password <span className="text-gray-300">SSV@2026</span>.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 bg-primary min-h-screen">
      <div className="container mx-auto px-6">
        <div className="mb-14 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
          <div className="max-w-4xl">
            <span className="text-accent uppercase tracking-[0.5em] text-sm block mb-4">Studio Owner</span>
            <h1 className="text-5xl md:text-7xl font-serif mb-6 text-white">Admin Gallery</h1>
            <p className="text-gray-400 text-lg leading-relaxed">
              Add photos to the Portfolio gallery or attach fresh work samples to a service section. Photos are saved in this browser for quick studio updates.
            </p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center justify-center gap-2 border border-white/10 px-6 py-3 text-sm uppercase tracking-widest text-gray-300 hover:border-accent hover:text-accent transition-colors"
          >
            <LogOut size={17} />
            Logout
          </button>
        </div>

        {message && (
          <div className="mb-8 border border-accent/30 bg-accent/10 px-5 py-4 text-accent text-sm uppercase tracking-widest">
            {message}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <form onSubmit={addPortfolioPhoto} className="border border-white/10 bg-white/[0.04] p-6 md:p-8">
            <div className="flex items-center gap-3 mb-8">
              <ImagePlus className="text-accent" />
              <h2 className="text-2xl font-serif text-white">Add Portfolio Photo</h2>
            </div>
            <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Photo Title</label>
            <input
              type="text"
              value={portfolioForm.title}
              onChange={(event) => setPortfolioForm({ ...portfolioForm, title: event.target.value })}
              className="w-full bg-black/30 border border-white/10 px-4 py-3 text-white mb-5 focus:border-accent outline-none"
              placeholder="Example: Golden Haldi Moment"
            />
            <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Gallery Category</label>
            <select
              value={portfolioForm.category}
              onChange={(event) => setPortfolioForm({ ...portfolioForm, category: event.target.value })}
              className="w-full bg-black/30 border border-white/10 px-4 py-3 text-white mb-5 focus:border-accent outline-none"
            >
              {portfolioCategories.map((category) => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
            <label className="flex flex-col items-center justify-center border border-dashed border-white/20 bg-black/20 px-6 py-8 text-center cursor-pointer hover:border-accent/60 transition-colors mb-6">
              <UploadCloud className="text-accent mb-3" />
              <span className="text-sm text-gray-300">
                {portfolioForm.file ? portfolioForm.file.name : 'Choose image for Portfolio'}
              </span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(event) => setPortfolioForm({ ...portfolioForm, file: event.target.files?.[0] || null })}
              />
            </label>
            <button type="submit" className="btn-primary w-full">Add To Portfolio</button>
          </form>

          <form onSubmit={addServicePhoto} className="border border-white/10 bg-white/[0.04] p-6 md:p-8">
            <div className="flex items-center gap-3 mb-8">
              <ImagePlus className="text-accent" />
              <h2 className="text-2xl font-serif text-white">Add Service Photo</h2>
            </div>
            <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Photo Title</label>
            <input
              type="text"
              value={serviceForm.title}
              onChange={(event) => setServiceForm({ ...serviceForm, title: event.target.value })}
              className="w-full bg-black/30 border border-white/10 px-4 py-3 text-white mb-5 focus:border-accent outline-none"
              placeholder="Example: Drone Entry Shot"
            />
            <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Service Section</label>
            <select
              value={serviceForm.service}
              onChange={(event) => setServiceForm({ ...serviceForm, service: event.target.value })}
              className="w-full bg-black/30 border border-white/10 px-4 py-3 text-white mb-5 focus:border-accent outline-none"
            >
              {serviceOptions.map((service) => (
                <option key={service} value={service}>{service}</option>
              ))}
            </select>
            <label className="flex flex-col items-center justify-center border border-dashed border-white/20 bg-black/20 px-6 py-8 text-center cursor-pointer hover:border-accent/60 transition-colors mb-6">
              <UploadCloud className="text-accent mb-3" />
              <span className="text-sm text-gray-300">
                {serviceForm.file ? serviceForm.file.name : 'Choose image for Services'}
              </span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(event) => setServiceForm({ ...serviceForm, file: event.target.files?.[0] || null })}
              />
            </label>
            <button type="submit" className="btn-primary w-full">Add To Service</button>
          </form>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <form onSubmit={addPortfolioVideo} className="border border-white/10 bg-white/[0.04] p-6 md:p-8">
            <div className="flex items-center gap-3 mb-8">
              <Video className="text-accent" />
              <h2 className="text-2xl font-serif text-white">Add Portfolio Video</h2>
            </div>
            <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Video Title</label>
            <input
              type="text"
              value={portfolioVideoForm.title}
              onChange={(event) => setPortfolioVideoForm({ ...portfolioVideoForm, title: event.target.value })}
              className="w-full bg-black/30 border border-white/10 px-4 py-3 text-white mb-5 focus:border-accent outline-none"
              placeholder="Example: Wedding Highlight"
            />
            <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Gallery Category</label>
            <select
              value={portfolioVideoForm.category}
              onChange={(event) => setPortfolioVideoForm({ ...portfolioVideoForm, category: event.target.value })}
              className="w-full bg-black/30 border border-white/10 px-4 py-3 text-white mb-5 focus:border-accent outline-none"
            >
              {portfolioCategories.map((category) => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
            <label className="flex flex-col items-center justify-center border border-dashed border-white/20 bg-black/20 px-6 py-8 text-center cursor-pointer hover:border-accent/60 transition-colors mb-6">
              <UploadCloud className="text-accent mb-3" />
              <span className="text-sm text-gray-300">
                {portfolioVideoForm.file ? portfolioVideoForm.file.name : 'Choose video for Portfolio'}
              </span>
              <input
                type="file"
                accept="video/*"
                className="hidden"
                onChange={(event) => setPortfolioVideoForm({ ...portfolioVideoForm, file: event.target.files?.[0] || null })}
              />
            </label>
            <button type="submit" className="btn-primary w-full">Add Video To Portfolio</button>
          </form>

          <form onSubmit={addServiceVideo} className="border border-white/10 bg-white/[0.04] p-6 md:p-8">
            <div className="flex items-center gap-3 mb-8">
              <Video className="text-accent" />
              <h2 className="text-2xl font-serif text-white">Add Service Video</h2>
            </div>
            <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Video Title</label>
            <input
              type="text"
              value={serviceVideoForm.title}
              onChange={(event) => setServiceVideoForm({ ...serviceVideoForm, title: event.target.value })}
              className="w-full bg-black/30 border border-white/10 px-4 py-3 text-white mb-5 focus:border-accent outline-none"
              placeholder="Example: Cinematic Teaser"
            />
            <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Service Section</label>
            <select
              value={serviceVideoForm.service}
              onChange={(event) => setServiceVideoForm({ ...serviceVideoForm, service: event.target.value })}
              className="w-full bg-black/30 border border-white/10 px-4 py-3 text-white mb-5 focus:border-accent outline-none"
            >
              {serviceOptions.map((service) => (
                <option key={service} value={service}>{service}</option>
              ))}
            </select>
            <label className="flex flex-col items-center justify-center border border-dashed border-white/20 bg-black/20 px-6 py-8 text-center cursor-pointer hover:border-accent/60 transition-colors mb-6">
              <UploadCloud className="text-accent mb-3" />
              <span className="text-sm text-gray-300">
                {serviceVideoForm.file ? serviceVideoForm.file.name : 'Choose video for Services'}
              </span>
              <input
                type="file"
                accept="video/*"
                className="hidden"
                onChange={(event) => setServiceVideoForm({ ...serviceVideoForm, file: event.target.files?.[0] || null })}
              />
            </label>
            <button type="submit" className="btn-primary w-full">Add Video To Service</button>
          </form>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <PhotoManager title="Portfolio Uploads" photos={portfolioPhotos} labelKey="category" onDelete={removePortfolioPhoto} />
          <PhotoManager title="Service Uploads" photos={servicePhotos} labelKey="service" onDelete={removeServicePhoto} />
          <VideoManager title="Portfolio Videos" videos={videos.filter((video) => video.placement === 'portfolio')} labelKey="category" onDelete={removeVideo} />
          <VideoManager title="Service Videos" videos={videos.filter((video) => video.placement === 'service')} labelKey="service" onDelete={removeVideo} />
        </div>
      </div>
    </div>
  );
};

const PhotoManager = ({ title, photos, labelKey, onDelete }) => (
  <section className="border border-white/10 bg-black/20 p-6">
    <h3 className="text-2xl font-serif text-white mb-6">{title}</h3>
    {photos.length === 0 ? (
      <p className="text-gray-500 text-sm">No uploads yet.</p>
    ) : (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {photos.map((photo) => (
          <div key={photo.id} className="group relative overflow-hidden border border-white/10">
            <img src={photo.url} alt={photo.title} className="h-48 w-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 bg-black/75 p-4">
              <p className="text-white font-serif">{photo.title}</p>
              <p className="text-accent text-[10px] uppercase tracking-widest">{photo[labelKey]}</p>
            </div>
            <button
              type="button"
              onClick={() => onDelete(photo.id)}
              className="absolute right-3 top-3 h-10 w-10 bg-black/70 text-white border border-white/10 flex items-center justify-center hover:bg-red-600 transition-colors"
              aria-label={`Delete ${photo.title}`}
            >
              <Trash2 size={18} />
            </button>
          </div>
        ))}
      </div>
    )}
  </section>
);

const VideoManager = ({ title, videos, labelKey, onDelete }) => (
  <section className="border border-white/10 bg-black/20 p-6">
    <h3 className="text-2xl font-serif text-white mb-6">{title}</h3>
    {videos.length === 0 ? (
      <p className="text-gray-500 text-sm">No videos yet.</p>
    ) : (
      <div className="space-y-4">
        {videos.map((video) => (
          <div key={video.id} className="flex items-center justify-between gap-4 border border-white/10 p-4">
            <div>
              <p className="text-white font-serif">{video.title}</p>
              <p className="text-accent text-[10px] uppercase tracking-widest">{video[labelKey]}</p>
            </div>
            <button
              type="button"
              onClick={() => onDelete(video.id)}
              className="h-10 w-10 bg-black/70 text-white border border-white/10 flex items-center justify-center hover:bg-red-600 transition-colors"
              aria-label={`Delete ${video.title}`}
            >
              <Trash2 size={18} />
            </button>
          </div>
        ))}
      </div>
    )}
  </section>
);

export default Admin;
