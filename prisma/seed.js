const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
  // Clear existing default data (assuming fresh db)
  console.log('Seed: Starting...')

  // Create Categories
  const categoryRPA = await prisma.category.upsert({
    where: { name: 'RPA Basics' },
    update: {},
    create: { name: 'RPA Basics' },
  })

  const categoryDev = await prisma.category.upsert({
    where: { name: 'Advanced Development' },
    update: {},
    create: { name: 'Advanced Development' },
  })

  // Create Badges
  const badge1 = await prisma.badge.create({
    data: {
      name: 'Mestre dos Seletores',
      description: 'Concluiu o treinamento avançado de seletores UiPath.',
      iconUrl: '🎯'
    }
  })

  const badge2 = await prisma.badge.create({
    data: {
      name: 'Iniciante RPA',
      description: 'Criou sua primeira automação.',
      iconUrl: '🚀'
    }
  })

  // Create Trainings
  await prisma.training.create({
    data: {
      title: 'Introdução ao UiPath',
      shortDesc: 'Aprenda os conceitos básicos da principal ferramenta de RPA.',
      longDesc: 'Este treinamento cobre instalação, interface do Studio, variáveis, argumentos e atividades iniciais para você criar seu primeiro robô.',
      categoryId: categoryRPA.id,
      level: 'BASIC',
      estimatedTime: 120,
      status: 'PUBLISHED',
      badgeId: badge2.id,
      order: 1
    }
  })

  await prisma.training.create({
    data: {
      title: 'Seletores Dinâmicos',
      shortDesc: 'Domine a arte de capturar elementos de UI.',
      longDesc: 'Entenda como utilizar wildcards, variáveis e o UiExplorer para construir robôs robustos que não falham por mudanças na tela.',
      categoryId: categoryDev.id,
      level: 'ADVANCED',
      estimatedTime: 90,
      status: 'PUBLISHED',
      badgeId: badge1.id,
      order: 2
    }
  })

  const bcrypt = require('bcrypt');
  
  const adminPasswordHash = await bcrypt.hash('admin123', 10);
  await prisma.user.upsert({
    where: { email: 'admin@rpatraining.com' },
    update: { passwordHash: adminPasswordHash },
    create: {
      name: 'Administrador RPA',
      email: 'admin@rpatraining.com',
      passwordHash: adminPasswordHash,
      role: 'ADMIN'
    }
  });

  const studentPasswordHash = await bcrypt.hash('aluno123', 10);
  await prisma.user.upsert({
    where: { email: 'aluno@empresa.com' },
    update: { passwordHash: studentPasswordHash },
    create: {
      name: 'Aluno Estudo',
      email: 'aluno@empresa.com',
      passwordHash: studentPasswordHash,
      role: 'USER'
    }
  });

  console.log('Seed: Completed!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
