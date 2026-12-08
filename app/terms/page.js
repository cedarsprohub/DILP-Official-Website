import LegalDoc from '@/components/legal/LegalDoc';
import { terms } from '@/lib/legal/terms';
import { ORG_NAME } from '@/lib/site';

export const metadata = {
  title: `${terms.title} | ${ORG_NAME}`,
  description: terms.description,
  openGraph: {
    title: `${terms.title} | ${ORG_NAME}`,
    description: terms.description,
  },
};

export default function TermsOfUse() {
  return <LegalDoc doc={terms} />;
}
