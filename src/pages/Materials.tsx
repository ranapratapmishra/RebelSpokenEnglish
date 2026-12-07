import {
  Check,
  Download,
  ExternalLink,
  Eye,
  FileText,
  MessageCircle,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { Button } from '../components/Button';
import { SectionHeading } from '../components/SectionHeading';
import {
  materialCategories,
  type MaterialCategory,
  type StudyMaterial,
} from '../data/materials';
import { contentService } from '../services/api';
import { usePageMeta } from '../utils/usePageMeta';
import { createGeneralEnquiryURL } from '../utils/whatsapp';

function downloadTextMaterial(filename: string, content: string) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function Materials() {
  usePageMeta({
    title: 'Study Materials',
    description:
      'Access REBEL Spoken English practice sheets, functional grammar guides, vocabulary checklists, conversation scenarios, and interview starters.',
  });

  const allMaterials = contentService.getMaterials();
  const [activeCategory, setActiveCategory] = useState<'All' | MaterialCategory>('All');
  const [previewMaterial, setPreviewMaterial] = useState<StudyMaterial | null>(null);

  const filteredMaterials =
    activeCategory === 'All'
      ? allMaterials
      : allMaterials.filter((item) => item.category === activeCategory);

  return (
    <div>
      {/* Header */}
      <section className="bg-[#102D91] text-white py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-sm font-semibold text-[#FFD900]">
            Learning Resources & Practice Materials
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold max-w-3xl leading-tight">
            Study Materials for Daily English Practice
          </h1>
          <p className="text-base sm:text-lg text-white/85 max-w-2xl leading-relaxed">
            Preview and download structured speaking drills, grammar reference sheets,
            and interview starters to support your daily English practice.
          </p>
        </div>
      </section>

      {/* Filter + Material Cards */}
      <section className="py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 mb-10">
            <div
              role="tablist"
              aria-label="Filter study materials by category"
              className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-white border border-[#E2E6F0] rounded-xl self-start"
            >
              {materialCategories.map((category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(category)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#102D91] text-white'
                        : 'text-[#4E5568] hover:text-[#102D91] hover:bg-[#F3F5FB]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
            <p className="text-sm text-[#4E5568]">
              Showing{' '}
              <span className="font-mono-tabular font-semibold text-[#101014]">
                {filteredMaterials.length}
              </span>{' '}
              study {filteredMaterials.length === 1 ? 'resource' : 'resources'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMaterials.map((material) => (
              <article
                key={material.id}
                className="bg-white rounded-2xl border border-[#E2E6F0] p-6 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-xs text-[#4E5568]">
                      <span className="font-semibold text-[#C00072]">
                        {material.category}
                      </span>{' '}
                      <span aria-hidden="true">·</span> {material.level}
                    </p>
                    <FileText
                      className="w-5 h-5 text-[#102D91] shrink-0"
                      aria-hidden="true"
                    />
                  </div>

                  <div>
                    <h2 className="text-lg font-bold text-[#102D91] leading-snug">
                      {material.title}
                    </h2>
                    <p className="text-xs text-[#4E5568] mt-1">{material.format}</p>
                  </div>

                  <p className="text-sm text-[#4E5568] leading-relaxed">
                    {material.description}
                  </p>

                  <ul className="space-y-2 pt-2 border-t border-[#E2E6F0]">
                    {material.practiceHighlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-xs sm:text-sm text-[#101014]"
                      >
                        <Check
                          className="w-4 h-4 text-[#102D91] mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2.5 pt-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Button
                      type="button"
                      onClick={() => setPreviewMaterial(material)}
                      variant="outline"
                      size="sm"
                      className="flex-1"
                    >
                      <Eye className="w-4 h-4" aria-hidden="true" />
                      <span>Read Guide</span>
                    </Button>
                    <Button
                      type="button"
                      onClick={() =>
                        downloadTextMaterial(
                          material.downloadFilename,
                          material.downloadContent
                        )
                      }
                      variant="primary"
                      size="sm"
                      className="flex-1"
                    >
                      <Download className="w-4 h-4" aria-hidden="true" />
                      <span>Download</span>
                    </Button>
                  </div>

                  {material.externalResourceUrl && material.externalResourceLabel && (
                    <a
                      href={material.externalResourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 w-full py-2 text-xs font-medium text-[#102D91] hover:underline"
                    >
                      <span>{material.externalResourceLabel}</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Future LMS & Batch Materials Note */}
      <section className="py-14 bg-white border-t border-[#E2E6F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <SectionHeading
            kicker="Enrolled Batch Resources"
            title="Looking for Complete Classroom Handouts?"
            description="Open practice sheets above are freely available to all visitors. Protected student-specific libraries and progress dashboards are planned for future platform versions; current batch notes are distributed directly to enrolled learners."
          />
          <div className="shrink-0">
            <Button
              as="a"
              href={createGeneralEnquiryURL()}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              size="md"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Enquire on WhatsApp</span>
            </Button>
          </div>
        </div>
      </section>

      {/* Accessible Inline Preview Modal */}
      {previewMaterial && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="material-preview-title"
          className="fixed inset-0 z-50 bg-[#101014]/60 flex items-center justify-center p-4"
          onClick={() => setPreviewMaterial(null)}
        >
          <div
            className="bg-white rounded-2xl border border-[#E2E6F0] max-w-2xl w-full max-h-[85vh] flex flex-col overflow-hidden shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-5 border-b border-[#E2E6F0] flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#C00072]">
                  {previewMaterial.category} <span aria-hidden="true">·</span>{' '}
                  {previewMaterial.level}
                </p>
                <h2
                  id="material-preview-title"
                  className="text-xl font-bold text-[#102D91] mt-1"
                >
                  {previewMaterial.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setPreviewMaterial(null)}
                aria-label="Close study guide preview"
                className="w-10 h-10 rounded-lg inline-flex items-center justify-center text-[#4E5568] hover:bg-[#F3F5FB] hover:text-[#101014] cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto flex-1">
              <pre className="whitespace-pre-wrap font-sans text-sm text-[#101014] leading-relaxed">
                {previewMaterial.downloadContent}
              </pre>
            </div>

            <div className="px-6 py-4 border-t border-[#E2E6F0] bg-[#F8F9FC] flex flex-wrap items-center justify-end gap-3">
              <Button
                type="button"
                onClick={() => setPreviewMaterial(null)}
                variant="outline"
                size="sm"
              >
                Close
              </Button>
              <Button
                type="button"
                onClick={() =>
                  downloadTextMaterial(
                    previewMaterial.downloadFilename,
                    previewMaterial.downloadContent
                  )
                }
                variant="primary"
                size="sm"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download Practice Sheet</span>
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
