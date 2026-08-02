import { prisma } from "./lib/prisma";

async function run() {
  // create user
  //   const createUser = await prisma.user.create({
  //     data: {
  //       name: "Pk2",
  //       email: "pk2@gmail.com"
  //     },
  //   });
  //   console.log("created user",createUser)

  //    create user
  //   const createPost = await prisma.post.create({
  //     data: {
  //       title: "This is title",
  //       content: "This is post content",
  //       authorId: 1,
  //     },
  //   });
  //   console.log("create post",createPost)

  //   create profile
  //   const createProfile = await prisma.profile.create({
  //     data: {
  //       bio: "from Bangladesh",
  //       userId: 1,
  //     },
  //   });
  //   console.log("create profile",createProfile)

  // retrieve  all user
  //   const users = await prisma.user.findMany({
  //     // include: {
  //     //   posts: true,
  //     //   profile: true,
  //     // },
  //     select: {
  //      id : true,
  //      name : true,
  //      email : true,
  //       posts: true,
  //       profile: true,
  //     },
  //   });
  //   console.dir(users, { depth: Infinity });

  // update user
  //   const updateUser = await prisma.profile.update({
  //     where: {
  //       userId: 1,
  //     },
  //     data: {
  //       bio: "Web Dev",
  //     },
  //     select: {
  //       id: true,
  //       bio: true,
  //       user: {
  //         select: {
  //           name: true,
  //           email: true,
  //         },
  //       },
  //     },
  //   });
  //   console.log("updated user", updateUser);

  // get user data by id
  // const getUserDataById = await prisma.user.findUnique({
  //     where : {
  //         id : 2
  //     },
  //     include :{
  //         posts : true,
  //         profile : true
  //     }
  // })

  // console.log("user",getUserDataById)

  // delete user
  // const deleteUser = await prisma.user.delete({
  //     where: {
  //         // email : 'pk2@gmail.com'
  //         id: 2
  //     }
  // })
  // console.log('delete user',deleteUser)

  // update or insert data

  const upsertUser = await prisma.user.upsert({
    where: {
      email: "gk@gmail.com",
    },
    update: {
      name: "GK 2",
    },
    create: {
      name: "GK",
      email: "gk@gmail.com",
    },
  });
  console.log("upsert user", upsertUser);
}

run();
