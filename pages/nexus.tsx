import Head from 'next/head';
import type { GetServerSideProps } from 'next';
import NexusCommandCenter from '@/components/nexus/NexusCommandCenter';
import { requirePrincipal } from '@/lib/auth/session';
import type { AuthenticatedPrincipal } from '@/types/backend';

interface NexusPageProps {
  principal: AuthenticatedPrincipal | null;
}

export default function NexusPage(_props: NexusPageProps) {
  return (
    <>
      <Head>
        <meta name="robots" content="noindex, nofollow" />
        <meta name="theme-color" content="#080808" />
      </Head>
      <NexusCommandCenter />
    </>
  );
}

export const getServerSideProps: GetServerSideProps<NexusPageProps> = async (context) => {
  if (process.env.EGONUX_AUTH_REQUIRED !== 'true') {
    return { props: { principal: null } };
  }

  try {
    return { props: { principal: await requirePrincipal(context.req) } };
  } catch {
    const destination = `/login?next=${encodeURIComponent(context.resolvedUrl)}`;
    return { redirect: { destination, permanent: false } };
  }
};
