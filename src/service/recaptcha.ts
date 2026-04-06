import type { Grecaptcha } from "../types/recaptcha";

const loadRecaptcha = (): Promise<Grecaptcha> => {
  return new Promise((resolve, reject) => {
    const siteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY;
    if (!siteKey) {
      reject(new Error("Missing reCAPTCHA key"));
      return;
    }

    if (window.grecaptcha?.execute) {
      resolve(window.grecaptcha as Grecaptcha);
      return;
    }

    const existing = document.getElementById(
      "recaptcha-script",
    ) as HTMLScriptElement | null;

    if (existing) {
      existing.onload = () => {
        if (window.grecaptcha) {
          resolve(window.grecaptcha as Grecaptcha);
        } else {
          reject(new Error("reCAPTCHA failed to initialize"));
        }
      };
      return;
    }

    const script = document.createElement("script");
    script.id = "recaptcha-script";
    script.src = `https://www.google.com/recaptcha/api.js?render=${siteKey}`;
    script.async = true;
    script.defer = true;
    script.onload = () => {
      if (window.grecaptcha) {
        resolve(window.grecaptcha as Grecaptcha);
      } else {
        reject(new Error("reCAPTCHA failed to initialize"));
      }
    };
    script.onerror = () => reject(new Error("Failed to load reCAPTCHA"));
    document.body.appendChild(script);
  });
};

export const getRecaptchaToken = async (
  action: string = "submit",
): Promise<string> => {
  const siteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY;
  if (!siteKey) {
    throw new Error("Missing reCAPTCHA site key");
  }

  const grecaptcha = await loadRecaptcha();
  return new Promise((resolve, reject) => {
    grecaptcha.ready(() => {           
      grecaptcha
        .execute(siteKey, { action }) 
        .then(resolve)
        .catch(reject);
    });
  });
};