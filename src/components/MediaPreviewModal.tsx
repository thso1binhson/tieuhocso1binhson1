import React from 'react';
import { X, Calendar, Layers, Image as ImageIcon, Video, Play, ExternalLink } from 'lucide-react';
import { MediaItem } from '../types';

interface MediaPreviewModalProps {
  media: MediaItem | null;
  onClose: () => void;
}

export const MediaPreviewModal: React.FC<MediaPreviewModalProps> = ({ media, onClose }) => {
  if (!media) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            {media.type === 'video' ? (
              <Video className="w-4 h-4 text-red-400" />
            ) : (
              <ImageIcon className="w-4 h-4 text-amber-300" />
            )}
            <span className="text-xs font-bold uppercase tracking-wider">
              {media.album}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-white rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Media Canvas */}
        <div className="w-full h-72 sm:h-96 bg-slate-950 flex items-center justify-center relative text-white overflow-hidden">
          {media.thumbnail ? (
            <div className="w-full h-full relative flex items-center justify-center bg-black">
              <img
                src={media.thumbnail}
                alt={media.title}
                className="max-w-full max-h-full object-contain"
              />
              {media.type === 'video' && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                  <div className="w-16 h-16 rounded-full bg-red-600 flex items-center justify-center shadow-lg animate-pulse">
                    <Play className="w-8 h-8 ml-1 fill-white" />
                  </div>
                </div>
              )}
            </div>
          ) : media.type === 'video' ? (
            <div className="text-center space-y-3 p-6">
              <div className="w-16 h-16 rounded-full bg-red-600 mx-auto flex items-center justify-center shadow-lg animate-pulse">
                <Play className="w-8 h-8 ml-1 fill-white" />
              </div>
              <p className="text-sm font-bold">{media.title}</p>
              <p className="text-xs text-slate-400 font-mono">Thời lượng: {media.duration}</p>
            </div>
          ) : (
            <div className="text-center space-y-3 p-6">
              <div className="w-16 h-16 rounded-full bg-blue-600/50 mx-auto flex items-center justify-center border border-blue-400/40">
                <ImageIcon className="w-8 h-8 text-amber-300" />
              </div>
              <p className="text-sm font-bold">{media.title}</p>
              <p className="text-xs text-slate-400">Album gồm {media.count} ảnh chất lượng cao</p>
            </div>
          )}
        </div>

        {/* Caption & Metadata */}
        <div className="p-5 bg-white space-y-2">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="font-semibold text-blue-700">{media.album}</span>
            <span aria-hidden="true">·</span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {media.date}
            </span>
          </div>

          <h3 className="text-base font-bold text-slate-900">
            {media.title}
          </h3>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            {media.description}
          </p>
        </div>

      </div>
    </div>
  );
};
