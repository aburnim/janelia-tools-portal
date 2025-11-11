'use client';

import { XMarkIcon } from '@heroicons/react/24/outline';

interface ImageModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageSrc: string;
  imageAlt: string;
}

export default function ImageModal({ isOpen, onClose, imageSrc, imageAlt }: ImageModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
        {/* Background overlay */}
        <div
          className="fixed inset-0 transition-opacity bg-black bg-opacity-90"
          onClick={onClose}
        />

        {/* Modal panel */}
        <div className="inline-block align-middle w-full max-w-6xl text-center">
          <div className="relative">
            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 z-10 bg-white rounded-full p-2 text-gray-700 hover:text-gray-900 focus:outline-none shadow-lg"
            >
              <XMarkIcon className="h-6 w-6" />
            </button>

            {/* Image */}
            <img
              src={imageSrc}
              alt={imageAlt}
              className="max-h-[90vh] max-w-full mx-auto object-contain cursor-pointer"
              onClick={onClose}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
