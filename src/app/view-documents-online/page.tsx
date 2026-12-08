import Breadcrumbs, { toolTrail } from '@/components/Breadcrumbs';
import { TOOLS_REGISTRY } from '@/config/tools-registry';
import { pageMetadata } from '@/config/page-metadata';
import { generateHreflangAlternates } from '@/config/i18n-registry';

import { translate } from '@/locales/translate';
// src/app/view-documents-online/page.tsx
import { Metadata } from 'next';
import DocumentViewerClient from './DocumentViewerClient';
import { ToolReviewSchema } from '@/components/reviews/ToolReviews';

export const revalidate = 3600;

const languages = generateHreflangAlternates('view-documents-online').languages;
export const metadata: Metadata = pageMetadata('en',
  'View Documents Online - Free Document Viewer | PDFConverter',
  'Preview supported PDF, Office, CSV and image files in your browser.',
  languages.en, languages,
);

export default function ViewDocumentsOnlinePage() {
  const locale = 'en' as const;
  const t = (value: string) => translate(locale, value);

  return (
    <>
      <ToolReviewSchema
        toolName={t("View Documents Online")}
        toolDescription={t("Open and preview PDF, Word DOCX, Excel XLSX, PPTX, CSV, and image files directly in your browser without software.")}
        toolSlug="view-documents-online"
      />
      <DocumentViewerClient
        breadcrumb={<Breadcrumbs locale={locale} centered trail={toolTrail(locale, TOOLS_REGISTRY['view-documents-online'])} />}
      />
    </>
  );
}