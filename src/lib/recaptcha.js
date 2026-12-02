// Google reCAPTCHA v3: invisible check for the public forms. The CMS verifies the token
// (dsu-backend/src/middlewares/recaptcha.ts) before it accepts a submission.

const SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || "";
const TIMEOUT_MS = 10_000;

let loading = null;

// Call when a form mounts, so the script is ready and Google can score the visit before submit.
export function loadRecaptcha() {
  if (!SITE_KEY || typeof window === "undefined") return Promise.resolve(null);
  if (!loading) {
    loading = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(SITE_KEY)}`;
      script.async = true;
      script.onload = () => window.grecaptcha.ready(() => resolve(window.grecaptcha));
      script.onerror = () => {
        script.remove();
        loading = null; // try again on the next call
        reject(new Error("Could not load reCAPTCHA"));
      };
      document.head.appendChild(script);
    });
    loading.catch(() => {});
  }
  return loading;
}

// Request headers carrying a fresh token. Call at submit time: a token lasts 2 minutes and works once.
// Returns no header when a token cannot be made; the CMS then answers with a message for the visitor.
export async function recaptchaHeaders(action) {
  let timer;
  try {
    const token = await Promise.race([
      loadRecaptcha().then((grecaptcha) => grecaptcha?.execute(SITE_KEY, { action })),
      new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error("reCAPTCHA timed out")), TIMEOUT_MS);
      }),
    ]);
    return token ? { "X-Recaptcha-Token": token } : {};
  } catch (error) {
    console.error(error);
    return {};
  } finally {
    clearTimeout(timer);
  }
}
