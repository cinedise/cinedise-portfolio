import type { Metadata } from 'next';
import MediaUploader from './MediaUploader';

export const metadata: Metadata = {
  title: 'Upload media - Keystatic Admin',
  robots: { index: false, follow: false },
};

export default function UploadPage() {
  return <MediaUploader />;
}
