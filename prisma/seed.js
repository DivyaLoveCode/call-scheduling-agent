// prisma/seed.js
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const adminEmail = 'admin@gmail.com';
  const newUsername = 'admin';
  const newPassword = 'admin123#';

  console.log("🔐 Seeding admin...");
  console.log(`➡ Email: ${adminEmail}`);
  console.log(`➡ Username: ${newUsername}`);
  console.log(`➡ Password: ${newPassword}`);

  const existingAdmin = await prisma.user.findUnique({
    where: { email: adminEmail },
  });

  if (existingAdmin) {
    console.log("⚠️ Admin already exists. Updating credentials...");
    await prisma.user.update({
      where: { email: adminEmail },
      data: {
        username: newUsername,
        password: await bcrypt.hash(newPassword, 10),
      },
    });
    console.log('✅ Superadmin updated');
  } else {
    console.log("➕ Creating new superadmin...");
    await prisma.user.create({
      data: {
        email: adminEmail,
        username: newUsername,
        password: await bcrypt.hash(newPassword, 10),
        role: 'superadmin',
      },
    });
    console.log('✅ Superadmin created');
  }
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
