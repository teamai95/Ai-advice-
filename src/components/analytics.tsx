import Script from "next/script";
import { site } from "@/lib/site";

/**
 * GA4 runs through Google Tag Manager (configure the GA4 tag inside GTM).
 * Consent Mode v2 defaults to "denied"; the cookie banner flips it on accept.
 * Netlify Analytics is server-side and needs no code (enable it in the Netlify UI).
 */
const CONSENT_DEFAULT = `
window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
window.gtag=gtag;
gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',wait_for_update:500});
try{if(localStorage.getItem('aii-consent')==='granted'){gtag('consent','update',{analytics_storage:'granted'});}}catch(e){}
`;

/** Inline in <head> so consent defaults are set before GTM loads. */
export function AnalyticsHead() {
  return <script id="consent-default" dangerouslySetInnerHTML={{ __html: CONSENT_DEFAULT }} />;
}

export function AnalyticsBody() {
  if (!site.gtmId) return null;
  return (
    <>
      <Script id="gtm" strategy="afterInteractive">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${site.gtmId}');`}
      </Script>
      <noscript>
        <iframe
          src={`https://www.googletagmanager.com/ns.html?id=${site.gtmId}`}
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}
          title="Google Tag Manager"
        />
      </noscript>
    </>
  );
}
