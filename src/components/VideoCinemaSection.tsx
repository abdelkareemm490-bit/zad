import React, { useEffect, useState } from 'react';
import { Film, MessageCircle, Play, X } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import type { VideoItem } from '../types/academy';
import { resolveVideoEmbed } from '../utils/mediaEmbed';
import { ResilientImage } from './ResilientImage';

export function VideoCinemaSection() {
  const { lang, store, triggerWhatsApp } = useAcademy();
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);

  useEffect(() => {
    if (!activeVideo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveVideo(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeVideo]);

  return (
    <section id="videos" className="scroll-mt-16 py-18 sm:py-22 bg-[#0D1321] text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#FFB800]">
              {lang === 'ar' ? 'استوديو الإنتاج المرئي والذكاء الاصطناعي' : 'AI Video & Motion Cinema Studio'}
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
              {lang === 'ar'
                ? 'فيديوهات تعليمية ومشاهد سينمائية بالذكاء الاصطناعي'
                : 'Cinematic AI Videos & Educational Motion Media'}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              {lang === 'ar'
                ? 'نصمم وننتج فيديوهات توعوية، شروحات موشن جرافيك، وريلز لمشاريع التخرج والأنشطة الجامعية بجودة بصرية عالية.'
                : 'We direct AI-assisted educational films, reels, and motion explainers tailored for student showcases, thesis defenses, and awareness campaigns.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              triggerWhatsApp(
                lang === 'ar'
                  ? 'السلام عليكم أكاديمية زاد، أرغب في طلب إنتاج فيديو تعليمي أو مونتاج بالذكاء الاصطناعي.'
                  : 'Hello Zad Academy, I would like to commission an AI educational video or motion reel.',
              )
            }
            className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-[#0D1321] bg-[#FFB800] hover:bg-[#E5A600] rounded-xl transition-colors whitespace-nowrap shrink-0 self-start lg:self-end"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{lang === 'ar' ? 'اطلب فيديو لمشروعك' : 'Commission a Video'}</span>
          </button>
        </div>

        {/* 16:9 Dark Cinema Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {store.videos.map((video) => (
            <article
              key={video.id}
              className="group rounded-2xl overflow-hidden bg-[#141C2F] border border-white/10 hover:border-[#FFB800]/50 transition-all duration-150 flex flex-col"
            >
              <button
                type="button"
                onClick={() => setActiveVideo(video)}
                aria-label={`${lang === 'ar' ? 'تشغيل' : 'Play'} ${lang === 'ar' ? video.titleAr : video.titleEn}`}
                className="relative aspect-video w-full overflow-hidden bg-[#080C16] text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FFB800]"
              >
                <ResilientImage
                  src={video.posterUrl}
                  fallbackSrc={video.posterFallback}
                  alt={lang === 'ar' ? video.titleAr : video.titleEn}
                  category="ai_media"
                  protectedMedia
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D1321]/90 via-[#0D1321]/30 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="w-16 h-16 rounded-full bg-[#FFB800] group-hover:bg-white text-[#0D1321] flex items-center justify-center shadow-xl transition-transform duration-150 group-hover:scale-105">
                    <Play className="w-7 h-7 fill-current ms-0.5" aria-hidden="true" />
                  </span>
                </div>
                <div className="absolute bottom-3 inset-x-4 flex items-center justify-between text-xs text-slate-200">
                  <span>{lang === 'ar' ? video.categoryAr : video.categoryEn}</span>
                  <span className="font-mono tabular-nums font-semibold text-[#FFB800]">
                    {video.duration}
                  </span>
                </div>
              </button>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                    {lang === 'ar' ? video.titleAr : video.titleEn}
                  </h3>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                    {lang === 'ar' ? video.descriptionAr : video.descriptionEn}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                  <span className="text-xs text-slate-400">
                    {video.videoUrl
                      ? lang === 'ar'
                        ? 'فيديو جاهز للتشغيل المحمي'
                        : 'Protected stream ready'
                      : lang === 'ar'
                        ? 'لقطة استوديو — يمكن ربط رابط YouTube أو Drive من لوحة الإدارة'
                        : 'Studio preview — link YouTube/Drive/MP4 via Admin'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveVideo(video)}
                    className="text-xs font-bold text-[#FFB800] hover:text-white whitespace-nowrap shrink-0 transition-colors"
                  >
                    {lang === 'ar' ? 'مشاهدة' : 'Watch'}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Cinema Modal Player */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cinema-modal-title"
          onContextMenu={(e) => e.preventDefault()}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#080C16]/90 backdrop-blur-md protected-surface"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="w-full max-w-4xl bg-[#0D1321] border border-white/15 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 px-6 py-4 border-b border-white/10">
              <div>
                <p className="text-xs text-[#FFB800] font-semibold">
                  {lang === 'ar' ? activeVideo.categoryAr : activeVideo.categoryEn} ·{' '}
                  <span className="font-mono tabular-nums">{activeVideo.duration}</span>
                </p>
                <h3 id="cinema-modal-title" className="mt-1 text-lg font-bold text-white">
                  {lang === 'ar' ? activeVideo.titleAr : activeVideo.titleEn}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label={lang === 'ar' ? 'إغلاق مشغل الفيديو' : 'Close video player'}
                className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="aspect-video w-full bg-black relative">
              {(() => {
                const resolved = resolveVideoEmbed(activeVideo.videoUrl);
                if (resolved.kind === 'youtube' || resolved.kind === 'gdrive') {
                  return (
                    <iframe
                      src={resolved.embedUrl}
                      title={lang === 'ar' ? activeVideo.titleAr : activeVideo.titleEn}
                      className="w-full h-full"
                      allow="autoplay; encrypted-media; picture-in-picture"
                      allowFullScreen
                    />
                  );
                }
                if (resolved.kind === 'mp4') {
                  return (
                    <video
                      src={resolved.src}
                      controls
                      autoPlay
                      controlsList="nodownload"
                      disablePictureInPicture
                      onContextMenu={(e) => e.preventDefault()}
                      className="w-full h-full"
                    />
                  );
                }
                return (
                  <div className="relative w-full h-full">
                    <ResilientImage
                      src={activeVideo.posterUrl}
                      fallbackSrc={activeVideo.posterFallback}
                      alt={lang === 'ar' ? activeVideo.titleAr : activeVideo.titleEn}
                      category="ai_media"
                      protectedMedia
                      className="w-full h-full object-cover opacity-75"
                    />
                    <div className="absolute inset-0 bg-[#0D1321]/60 flex flex-col items-center justify-center p-6 text-center">
                      <Film className="w-10 h-10 text-[#FFB800] mb-3" aria-hidden="true" />
                      <p className="text-base sm:text-lg font-bold text-white max-w-lg">
                        {lang === 'ar'
                          ? 'معاينة بصرية للاستوديو — اطلب النسخة الكاملة عبر واتساب أو أضف رابط YouTube / Google Drive / MP4 من لوحة الإدارة'
                          : 'Studio Visual Preview — request the full showcase reel on WhatsApp or attach a YouTube / Google Drive / MP4 link from the Admin Dashboard.'}
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          triggerWhatsApp(
                            lang === 'ar'
                              ? `السلام عليكم أكاديمية زاد، أود مشاهدة نموذج الفيديو "${activeVideo.titleAr}" وطلب عمل مشابه.`
                              : `Hello Zad Academy, I would like to view the full reel for "${activeVideo.titleEn}" and request a similar video.`,
                          )
                        }
                        className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-[#0D1321] bg-[#FFB800] hover:bg-[#E5A600] rounded-xl transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        <span>{lang === 'ar' ? 'اطلب نموذج الفيديو عبر واتساب' : 'Request Video Sample on WhatsApp'}</span>
                      </button>
                    </div>
                  </div>
                );
              })()}
            </div>

            <div className="px-6 py-4 bg-[#141C2F] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs sm:text-sm text-slate-300">
                {lang === 'ar' ? activeVideo.descriptionAr : activeVideo.descriptionEn}
              </p>
              <button
                type="button"
                onClick={() =>
                  triggerWhatsApp(
                    lang === 'ar'
                      ? `السلام عليكم أكاديمية زاد، أرغب في إنتاج فيديو مشابه لـ "${activeVideo.titleAr}".`
                      : `Hello Zad Academy, I would like to produce a video similar to "${activeVideo.titleEn}".`,
                  )
                }
                className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs sm:text-sm font-bold text-[#0D1321] bg-[#FFB800] hover:bg-[#E5A600] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{lang === 'ar' ? 'اطلب فيديو مشابه' : 'Order Similar Video'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
