// Google Apps Script web-app URL that stores enquiries (see google-apps-script/README.md).
// Paste the deployment URL below — it looks like https://script.google.com/macros/s/AKfy…/exec
// It is safe to commit: the sheet only ever receives encrypted payloads.
const DEPLOYMENT_URL = 'https://script.google.com/a/macros/weareproxie.com/s/AKfycbz4iqWBDP9Vh_pahU9wIGMjs9ErDo7AJiJo8HuaJ3pOiyalREHHYVWV7Nv7FyLA66tE/exec';

export const ENQUIRY_ENDPOINT = import.meta.env.VITE_ENQUIRY_ENDPOINT || DEPLOYMENT_URL;
export const isConfigured = () => /^https?:\/\//.test(ENQUIRY_ENDPOINT);
