import { createNewUser } from "../services/auth.service.js"
import { hashPassword } from "../utils/bcrypt.js"

export const register = async (req, res, next) => {
  try {
    const {username, email, password} = req.body
    const newUser = await createNewUser({
      username, email, password: hashPassword(password)
    })
    res.json({
    message: "Register Successful.",
    user: {
      id: newUser.id,
      username: newUser.username,
      email: newUser.email,
    },
  });
  } catch (error) {
    next(error)
  }
}