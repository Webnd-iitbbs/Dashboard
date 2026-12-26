import { PrismaClient } from "@prisma/client";

try {
  process.loadEnvFile?.();
} catch {
  // Ignore missing .env when environment variables are provided externally
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function main() {
  const rawEmail = process.argv[2];
  const email = typeof rawEmail === "string" ? rawEmail.trim().toLowerCase() : "";

  if (!email || !EMAIL_REGEX.test(email)) {
    console.error("Usage: node scripts/make-admin.mjs <email>");
    process.exit(1);
  }

  const prisma = new PrismaClient();

  try {
    const user = await prisma.user.findFirst({
      where: {
        email: {
          equals: email,
          mode: "insensitive",
        },
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        isActive: true,
      },
    });

    if (!user) {
      console.error(`No existing user found with email: ${email}`);
      process.exitCode = 1;
      return;
    }

    if (user.role === "ADMIN") {
      console.log(`User ${user.name} (${user.email}) is already an ADMIN.`);
      return;
    }

    await prisma.$transaction(async (tx) => {
      await tx.user.update({
        where: { id: user.id },
        data: { role: "ADMIN" },
        select: { id: true },
      });

      await tx.mentorStudent.updateMany({
        where: {
          isActive: true,
          OR: [{ studentId: user.id }, { mentorId: user.id }],
        },
        data: { isActive: false },
      });
    });

    console.log(
      `Promoted ${user.name} (${user.email}) from ${user.role} to ADMIN.`
    );
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((err) => {
  console.error("Failed to promote user to ADMIN:", err);
  process.exit(1);
});
