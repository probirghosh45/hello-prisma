import { prisma } from "./lib/prisma";

async function run() {
  // const createUser = await prisma.user.create({
  //     data:{
  //         name : "JKR",
  //         email: "jkr@gmail.com",
  //         role : "ADMIN"
  //     }
  // })

  // console.log("Created User :",createUser)

  //create a post
  //   const createPost = await prisma.post.create({
  //     data: {
  //       title: "My First Post",
  //       content: "This is the content of my first post.",
  //       isPublished: true,
  //       authorId: 5,
  //     },
  //   });

  //   console.log("Created Post :", createPost);

  //create profile
  //   const createProfile = await prisma.profile.create({
  //     data: {
  //       bio: "This is my bio.",
  //       userId: 7,
  //     },
  //   });

  //   console.log("Created Profile :", createProfile);

  //retrieve all user

  // const user = await prisma.user.findMany()

  // const user = await prisma.user.findMany({
  //     where : {email :{endsWith : "gmail.com"}}
  // })

  // const user = await prisma.user.findUnique({
  //     // where : {email : "pk2@gmail.com"}
  //     where : {id : 5}
  // })

  // const user = await prisma.user.findMany({
  //     // where : {email : "pk2@gmail.com"}
  //     // where : {id : 5}
  //     include : {
  //         posts : true,
  //         profile : true
  //     }
  // })

  // const user = await prisma.user.findMany({
  //     select :{
  //         id: true,
  //         name: true,
  //         email: true,
  //         posts : true,
  //         profile : true
  //     }
  // })
  // // console.log("all user:",user)
  // console.dir(user,{depth : Infinity})

  // const updateProfile = await prisma.profile.update({
  //     where : {userId : 5},
  //     data : {
  //         bio : "Web Developer"
  //     }
  // });

  //    console.log(updateProfile)

  //delete user
//   const deleteUser = await prisma.user.delete({
//     where: { id: 6 },
//   });
//   console.log(deleteUser);

//get user by id
//   const user = await prisma.user.findUnique({
//     where: { id: 6 },
//     include: {
//       posts: true,
//       profile: true,
//     },
//   });
//   console.log(user);

const upsertUser = await prisma.user.upsert({
    where : {email : "pk2026@gmail.com"},
    update : {name : "Pk2026"},
    create : {
        name : "Pk2026",
        email : "pk2026@gmail.com"
    }
})

console.log("upsertUser:",upsertUser)


}
run();
