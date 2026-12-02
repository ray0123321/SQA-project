// Central place for environment settings (URL, credentials, timeouts).
module.exports = {
  baseURL: process.env.BASE_URL || 'https://opensource-demo.orangehrmlive.com',
  loginPath: '/web/index.php/auth/login',
  validUser: {
    username: process.env.OHRM_USER || 'Admin',
    password: process.env.OHRM_PASS || 'admin123',
  },
  timeouts: { action: 15000, navigation: 60000 },
};
