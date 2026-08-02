<<<<<<< HEAD
import { prisma } from "./lib/prisma";
=======
import { prisma } from './lib/prisma'
>>>>>>> dev

async function main() {
  // Create a new user with a post
  const user = await prisma.user.create({
    data: {
<<<<<<< HEAD
      name: "Alice2",
      email: "alice2@prisma.io",
      posts: {
        create: {
          title: "Hello World 2",
          content: "This is my second post!",
          isPublished: true,
=======
      name: 'Alice',
      email: 'alice2@prisma.io',
      posts: {
        create: {
          title: 'Hello World',
          content: 'This is my first post!',
          published: true,
>>>>>>> dev
        },
      },
    },
    include: {
      posts: true,
    },
<<<<<<< HEAD
  });
  console.log("Created user:", user);
=======
  })
  console.log('Created user:', user)
>>>>>>> dev

  // Fetch all users with their posts
  const allUsers = await prisma.user.findMany({
    include: {
      posts: true,
    },
<<<<<<< HEAD
  });
  console.log("All users:", JSON.stringify(allUsers, null, 2));
=======
  })
  console.log('All users:', JSON.stringify(allUsers, null, 2))
>>>>>>> dev
}

main()
  .then(async () => {
<<<<<<< HEAD
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
=======
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
>>>>>>> dev
