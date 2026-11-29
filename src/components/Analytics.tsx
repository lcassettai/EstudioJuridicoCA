import Script from 'next/script';
export default function Analytics(){return <><Script src="https://www.googletagmanager.com/gtag/js?id=G-EZW79Y5M8E" strategy="lazyOnload"/><Script id="analytics" strategy="lazyOnload">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-EZW79Y5M8E');`}</Script></>}
