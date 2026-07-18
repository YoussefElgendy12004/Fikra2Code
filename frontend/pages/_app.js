import '../styles/globals.css';
import Head from 'next/head';

export default function App({ Component, pageProps }) {
  return (
    <>
      <Head>
        <title>Fikra 2Code - Learn Coding with Fun!</title>
        <meta name="description" content="Fikra 2Code teaches programming to kids aged 7-14 using Scratch and Python." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.svg" />
      </Head>
      <Component {...pageProps} />
    </>
  );
}
