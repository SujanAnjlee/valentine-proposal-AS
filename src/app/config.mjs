// src/app/config.mjs

export const siteConfig = {
  // Use environment variables or fallback to defaults
  valentineName: process.env.NEXT_PUBLIC_VALENTINE_NAME || "Valentine",
  
  // You can add more customizable fields here
  specialMessage: process.env.NEXT_PUBLIC_SPECIAL_MESSAGE || "I'm so glad I found you!",
  
};