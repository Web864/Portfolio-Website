import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import projects from '../data/projects';
import { Stagger, StaggerItem } from './Stagger';

export default function ProjectGrid({ limit }) {
  const [modalImages, setModalImages] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const total = modalImages.length;

  const openModal = (images, index = 0) => {
    if (!images || images.length === 0) return;
    setModalImages(images);
    setCurrentIndex(index);
  };
  const closeModal = useCallback(() => {
    setModalImages([]);
    setCurrentIndex(0);
  }, []);
  const nextImage = useCallback(() => setCurrentIndex((p) => (p + 1) % total), [total]);
  const prevImage = useCallback(() => setCurrentIndex((p) => (p - 1 + total) % total), [total]);

  useEffect(() => {
    if (!total) return undefined;
    const onKey = (e) => {
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
      if (e.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [total, nextImage, prevImage, closeModal]);

  const list = limit ? projects.slice(0, limit) : projects;

  return (
    <>
      <Stagger as="ul" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((project) => {
          const images = project.images || [];
          return (
            <StaggerItem as="li" key={project.id} className="h-full">
              <div className="card-link flex h-full flex-col overflow-hidden !p-0">
                <div className="relative">
                  {images.length > 0 ? (
                    <button
                      type="button"
                      onClick={() => openModal(images, 0)}
                      className="group block w-full overflow-hidden"
                      aria-label={`View ${project.title} screenshots`}
                    >
                      <img
                        src={images[0]}
                        alt={`${project.title} screenshot`}
                        loading="lazy"
                        className="h-48 w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    </button>
                  ) : (
                    <div
                      aria-hidden="true"
                      className="animated-gradient flex h-48 items-center justify-center text-5xl font-bold text-white/80"
                    >
                      {project.title.charAt(0)}
                    </div>
                  )}
                  {project.status && (
                    <span className="absolute left-3 top-3 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-800 shadow">
                      {project.status}
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-semibold">{project.title}</h3>
                  <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">{project.description}</p>
                  <ul className="mt-3 flex flex-wrap gap-2" aria-label="Technologies">
                    {project.tags.map((tag) => (
                      <li key={tag} className="rounded-full bg-neutral-100 px-2.5 py-1 text-xs dark:bg-neutral-800">
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex gap-3 pt-5">
                    {project.demo && (
                      <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn-primary !px-4 !py-2">
                        {project.demoLabel || 'View post'}
                      </a>
                    )}
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-ghost !px-4 !py-2">
                        Code
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </StaggerItem>
          );
        })}
      </Stagger>

      <AnimatePresence>
        {total > 0 && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
            onClick={closeModal}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="Project screenshots"
          >
            <div className="relative w-full max-w-4xl">
              <motion.img
                key={currentIndex}
                src={modalImages[currentIndex]}
                alt={`Screenshot ${currentIndex + 1} of ${total}`}
                className="max-h-[80vh] w-full rounded-lg object-contain"
                onClick={(e) => e.stopPropagation()}
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -60 }}
                transition={{ duration: 0.35 }}
              />
              {total > 1 && (
                <>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      prevImage();
                    }}
                    className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-3 text-white"
                    aria-label="Previous screenshot"
                  >
                    ◀
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      nextImage();
                    }}
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-3 text-white"
                    aria-label="Next screenshot"
                  >
                    ▶
                  </button>
                </>
              )}
              <button
                type="button"
                autoFocus
                onClick={(e) => {
                  e.stopPropagation();
                  closeModal();
                }}
                className="absolute right-3 top-3 rounded-full bg-white px-4 py-1.5 text-sm font-medium text-black"
              >
                Close
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
