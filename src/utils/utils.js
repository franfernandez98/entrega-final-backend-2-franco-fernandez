import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const createHash = (password) => {
 return bcrypt.hashSync(password, bcrypt.genSaltSync(10));
};

export const isValidPassword = (user, password) => {
 return bcrypt.compareSync(password, user.password)
};

export const PRIVATE_KEY = "ashdguof4haew9sdDSFZAfd"

export const generateToken = user => {
  const token = jwt.sign({ user }, PRIVATE_KEY)
  return token
}

export const verifySign = (token) => {
  try {
    const credentials = jwt.verify(token, PRIVATE_KEY);
    return credentials
  } catch (error) {
    console.error("Invalid signature")
    return null  
  }
};

const newToken = generateToken( { username: "fran", isAdmin: "true" })
 console.log(newToken)

 const verifyToken = verifySign(newToken)
 console.log(verifyToken);

