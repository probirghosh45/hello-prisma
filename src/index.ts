import { PrismaClient } from "@prisma/client";


const prisma = new PrismaClient();

async function main() {
  const result = await prisma.user.create({
    data: {
      name: "Tisha Dey",
      email: "Tishadey@gmail.com",
      profilePhoto: "tisha.png",
    },
  });

  //  console.log(result)

  const userData = await prisma.user.findMany({
    where: {
      // id : 9
      // name : "Probir Ghosh"
      email: "Tishadey@gmail.com",
    },
  });

  console.log(userData);

  const userData2 = await prisma.user.findMany({});

  console.log(userData2);

  const findUserById = await prisma.user.findUnique({
    where: {
      id: 4,
    },
  });
  // console.log(findUserById)

  //   const findUserById2 = await prisma.user.findUniqueOrThrow({
  //   where : {
  //     id : 25
  //   }
  // })
  // console.log(findUserById2)

  // update user data

  const updatedUser = await prisma.user.update({
    where: {
      id: 1,
    },
    data: {
      name: "PK",
    },
  });

  // console.log(updatedUser)

  const updatedUser2 = await prisma.user.updateMany({
    where: {
      profilePhoto: null,
    },
    data: {
      profilePhoto: "default-photo.png",
    },
  });

  // console.log(updatedUser2)

    const updatedUser3 = await prisma.user.updateManyAndReturn({
    where: {
      profilePhoto: null,
    },
    data: {
      profilePhoto: "default-photo.png",
    },
  });

  // console.log(updatedUser3)  // data will be shown

  // delete user

  // const deleteUser = await prisma.user.delete({
  //   where: {
  //     id: 12,
  //   },
  // });

  // console.log(deleteUser);



  // Delete multiple users by condition => do it 


  // Retrieve all data from DB => do it


}

main();
