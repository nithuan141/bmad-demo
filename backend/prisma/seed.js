const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

const BRANCHES = ['CSE', 'ECE', 'MECH', 'CIVIL', 'EEE'];

const COMPANIES = [
  { name: 'Acme Corp', website: 'https://acme.example.com' },
  { name: 'Globex', website: 'https://globex.example.com' },
  { name: 'Initech', website: 'https://initech.example.com' },
  { name: 'Umbrella Tech', website: 'https://umbrella.example.com' },
  { name: 'Soylent Systems', website: 'https://soylent.example.com' },
];

function daysFromNow(n) {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d;
}

async function main() {
  // Clean slate for repeated demo runs.
  await prisma.application.deleteMany();
  await prisma.drive.deleteMany();
  await prisma.company.deleteMany();
  await prisma.studentProfile.deleteMany();
  await prisma.user.deleteMany();

  const tpoPasswordHash = await bcrypt.hash('TpoPass123!', 10);
  await prisma.user.create({
    data: {
      email: 'tpo@placetrack.test',
      passwordHash: tpoPasswordHash,
      role: 'TPO',
    },
  });

  const companies = [];
  for (const c of COMPANIES) {
    companies.push(await prisma.company.create({ data: c }));
  }

  const driveTemplates = [
    { jobRole: 'Software Engineer', ctcLpa: 12, minCgpa: 7, maxBacklogs: 0, deadline: 7 },
    { jobRole: 'Data Analyst', ctcLpa: 8, minCgpa: 6.5, maxBacklogs: 1, deadline: 12 },
    { jobRole: 'QA Engineer', ctcLpa: 6, minCgpa: 6, maxBacklogs: 2, deadline: 20 },
  ];

  let driveCount = 0;
  for (const company of companies) {
    for (const t of driveTemplates) {
      if (driveCount >= 12) break;
      await prisma.drive.create({
        data: {
          companyId: company.id,
          jobRole: t.jobRole,
          ctcLpa: t.ctcLpa,
          minCgpa: t.minCgpa,
          eligibleBranches: JSON.stringify(BRANCHES),
          maxBacklogs: t.maxBacklogs,
          deadline: daysFromNow(t.deadline + driveCount),
          status: 'OPEN',
          rounds: JSON.stringify(['Online Test', 'Technical Interview', 'HR Interview']),
        },
      });
      driveCount += 1;
    }
    if (driveCount >= 12) break;
  }

  const studentPasswordHash = await bcrypt.hash('StudentPass123!', 10);
  for (let i = 1; i <= 20; i += 1) {
    const user = await prisma.user.create({
      data: {
        email: `student${i}@placetrack.test`,
        passwordHash: studentPasswordHash,
        role: 'STUDENT',
      },
    });
    await prisma.studentProfile.create({
      data: {
        userId: user.id,
        branch: BRANCHES[i % BRANCHES.length],
        cgpa: 6 + (i % 5),
        activeBacklogs: i % 3,
        gradYear: 2026,
      },
    });
  }

  console.log(`Seeded 1 TPO, 20 students, ${companies.length} companies, ${driveCount} drives.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
