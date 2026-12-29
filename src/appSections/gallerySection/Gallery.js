"use client";
import React, { useState } from "react";
import Image from "next/image";
import { Arrow1, Arrow2 } from "../../../public/svg";

const pageButtonClass =
  "group flex cursor-pointer flex-col items-center justify-center rounded-full border border-ink p-2.5 transition-colors duration-500 hover:bg-ink";
const pageIconClass = "size-6 group-hover:[&_path]:fill-white";
const modalButtonClass =
  "cursor-pointer rounded-full bg-black/50 p-2.5 text-white transition-colors duration-300 hover:bg-black/80 disabled:cursor-not-allowed disabled:opacity-50";
const modalIconClass = "size-[13.333px]";

const Gallery = ({ galleryImages }) => {
  const actualGalleryImages = galleryImages[0]?.galleryImages;
  const itemsPerPage = 20;
  const totalPages = Math.ceil(actualGalleryImages?.length / itemsPerPage);
  const [currentPage, setCurrentPage] = useState(1);
  const [enlargedImageIndex, setEnlargedImageIndex] = useState(null);

  const handleNextPage = () => {
    setCurrentPage((prevPage) => Math.min(prevPage + 1, totalPages));
  };

  const handlePrevPage = () => {
    setCurrentPage((prevPage) => Math.max(prevPage - 1, 1));
  };

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(
    startIndex + itemsPerPage,
    actualGalleryImages?.length
  );
  const displayedImages = actualGalleryImages?.slice(startIndex, endIndex);

  const handleImageClick = (index) => {
    setEnlargedImageIndex(index);
  };

  const handleCloseModal = () => {
    setEnlargedImageIndex(null);
  };

  const handleModalNext = () => {
    if (enlargedImageIndex < actualGalleryImages.length - 1) {
      setEnlargedImageIndex(enlargedImageIndex + 1);
    }
  };

  const handleModalPrev = () => {
    if (enlargedImageIndex > 0) {
      setEnlargedImageIndex(enlargedImageIndex - 1);
    }
  };

  return (
    <section className="section-y">
      <div className="site-container flex flex-col items-center gap-8">
        <div className="grid grid-cols-3 gap-4 px-4 max-lg:grid-cols-2 max-[481px]:grid-cols-1">
          {displayedImages?.map((img, index) => (
            <div
              key={index}
              className="group relative cursor-pointer overflow-hidden rounded-[5px]"
              onClick={() => handleImageClick(startIndex + index)}
            >
              <Image
                src={img}
                alt="Gallery Image"
                width={448}
                height={488}
                className="size-full transition-transform duration-500 group-hover:scale-110"
              />
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-center gap-2.5">
          <button
            onClick={handlePrevPage}
            disabled={currentPage === 1}
            className={pageButtonClass}
          >
            <Arrow1 className={pageIconClass} />
          </button>

          <span>{`${currentPage} / ${totalPages}`}</span>

          <button
            onClick={handleNextPage}
            disabled={currentPage === totalPages}
            className={pageButtonClass}
          >
            <Arrow2 className={pageIconClass} />
          </button>
        </div>
      </div>

      {enlargedImageIndex !== null && (
        <div className="fixed inset-0 z-1000 flex items-center justify-center bg-black/80" onClick={handleCloseModal}>
          <div
            className="relative flex items-center justify-center rounded-lg bg-white p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-4 right-4 z-1001 cursor-pointer text-2xl/[normal] font-normal text-white hover:text-[red]"
              onClick={handleCloseModal}
            >
              &times;
            </button>
            <Image
              src={actualGalleryImages[enlargedImageIndex]}
              alt="Enlarged Image"
              width={800}
              height={800}
              className="max-h-[90vh] max-w-[90vw] rounded-lg object-contain"
            />

            <div className="absolute top-1/2 z-1001 flex w-full -translate-y-1/2 items-center justify-between px-4">
              <button
                onClick={handleModalPrev}
                disabled={enlargedImageIndex === 0}
                className={modalButtonClass}
              >
                <Arrow1 className={modalIconClass} />
              </button>
              <button
                onClick={handleModalNext}
                disabled={enlargedImageIndex === actualGalleryImages.length - 1}
                className={modalButtonClass}
              >
                <Arrow2 className={modalIconClass} />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
