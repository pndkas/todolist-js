import {prisma} from "../lib/prisma.js"

export const createNewUser = async (data) => {
  return await prisma.user.create({
    data: {
      username: data.username,
      email: data.email,
      password: data.password,
    }
  })
}