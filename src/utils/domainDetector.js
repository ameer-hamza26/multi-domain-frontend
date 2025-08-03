// Domain detection utility
export const DOMAINS = {
  DOMAIN_1: 'domain1.com',
  DOMAIN_2: 'domain2.com',
  DOMAIN_3: 'domain3.com',
  LOCALHOST: 'localhost'
};

export const THEMES = {
  [DOMAINS.DOMAIN_1]: 'modern',
  [DOMAINS.DOMAIN_2]: 'classic',
  [DOMAINS.DOMAIN_3]: 'minimal',
  [DOMAINS.LOCALHOST]: 'modern' // Default theme for development
};

export const getCurrentDomain = () => {
  return window.location.hostname;
};

export const getCurrentTheme = () => {
  const domain = getCurrentDomain();
  return THEMES[domain] || THEMES[DOMAINS.LOCALHOST];
};

export const isDomain = (domain) => {
  return getCurrentDomain() === domain;
}; 