import bcrypt from "bcrypt"

const SALT = 9

export const hashPassword = (password) => {
  return bcrypt.hashSync(password, SALT)
}

export const comparePassword = (password, hash) => {
  return bcrypt.compareSync(password, hash)
}