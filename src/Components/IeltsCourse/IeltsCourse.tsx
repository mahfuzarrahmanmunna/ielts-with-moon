// pages/ielts-course.tsx
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import Head from 'next/head';
import TitleSection from '@/components/TitleSection';

interface Product {
  title: string;
}

export const getServerSideProps: GetServerSideProps<{ product: Product }> = async () => {
  const res = await fetch(
    'https://api.10minuteschool.com/discovery-service/api/v1/products/ielts-course?lang=en',
    {
      headers: {
        'X-TENMS-SOURCE-PLATFORM': 'web',
        'accept': 'application/json',
      },
    }  
  );  

  const data = await res.json();

  return {
    props: {
      product: {
        title: data.title,
      },
    },
  };
};

export default function IELTSPage({
  product,
}: InferGetServerSidePropsType<typeof getServerSideProps>) {
  return (
    <>
      <Head>
        <title>{product.title}</title>
      </Head>
      <main className="min-h-screen bg-gray-50">
        <TitleSection title={product.title} />
      </main>
    </>
  );
}
