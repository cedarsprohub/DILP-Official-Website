import LegalDoc from '@/components/legal/LegalDoc';
import { privacy } from '@/lib/legal/privacy';
import { ORG_NAME } from '@/lib/site';

export const metadata = {
  title: `${privacy.title} | ${ORG_NAME}`,
  description: privacy.description,
  openGraph: {
    title: `${privacy.title} | ${ORG_NAME}`,
    description: privacy.description,
  },
};

export default function PrivacyPolicy() {
  return <LegalDoc doc={privacy} />;
}
