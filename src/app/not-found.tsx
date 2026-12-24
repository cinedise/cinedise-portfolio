import type { Metadata } from 'next';
import SiteLayout from './(site)/layout';
import NotFoundContent from '@/components/NotFoundContent';

export const metadata: Metadata = {
  title: 'Page Not Found | Cinedise Studio',
};

/**
 * 404 for every unknown URL. It renders outside the (site) group,
 * so wrap the page in the site layout to keep the header and footer.
 */
export default function NotFound() {
  return (
    <SiteLayout>
      <NotFoundContent />
    </SiteLayout>
  );
}
