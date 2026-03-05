const http = require('http');
const bcrypt = require('bcrypt');
const app = require('./src/app');
const env = require('./src/config/env');
const { sequelize, User } = require('./src/models');
const { initSocket } = require('./src/socket');
const { ROLES } = require('./src/constants');

async function seedAdminIfEnabled() {
  if (String(process.env.ADMIN_SEED_ENABLED).toLowerCase() !== 'true') {
    return;
  }

  const email = String(process.env.ADMIN_SEED_EMAIL || '').trim().toLowerCase();
  const password = String(process.env.ADMIN_SEED_PASSWORD || '');
  const name = String(process.env.ADMIN_SEED_NAME || 'Admin User').trim();
  const phone = String(process.env.ADMIN_SEED_PHONE || '1234567890').trim();

  if (!email || !password) {
    console.warn('ADMIN_SEED_ENABLED=true but ADMIN_SEED_EMAIL or ADMIN_SEED_PASSWORD is missing.');
    return;
  }

  const existing = await User.findOne({ where: { email } });
  if (existing) {
    return;
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  await User.create({
    name,
    email,
    password: hashedPassword,
    phone,
    role: ROLES.ADMIN,
  });

  console.log(`Seeded default admin account: ${email}`);
}

async function startServer() {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    await seedAdminIfEnabled();

    const server = http.createServer(app);
    initSocket(server);

    server.listen(env.port, () => {
      console.log(`Plasma Connect API running on port ${env.port}`);
    });
  } catch (error) {
    console.error('Failed to boot server:', error);
    process.exit(1);
  }
}

startServer();
