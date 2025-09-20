// Export environment values as a JS object so this file is valid JavaScript.
// You can require this file elsewhere: const env = require('./config/env');
module.exports = {
  PORT: '5001',
  NODE_ENV: 'development',

  CLERK_PUBLISHABLE_KEY: 'pk_test_Z29sZGVuLXBpcmFuaGEtMS5jbGVyay5hY2NvdW50cy5kZXYk',
  CLERK_SECRET_KEY: 'sk_test_NBy9uiUD7D9e9A02wRp4wHKHnpRVq0KzPKGdfNACIe',

  MONGO_URI: '',

  ARCJET_ENV: 'development',
  ARCJET_KEY: 'ajkey_01k5mk3361edrv91mh3qryqm58',

  CLOUDINARY_CLOUD_NAME: 'dyfqon1v6',
  CLOUDINARY_API_KEY: '224179676333261',
  CLOUDINARY_API_SECRET: 'V7fpjTOz6TZ-3xJpFr8hFpjosrw',
};