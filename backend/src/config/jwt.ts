import jwt, { SignOptions } from 'jsonwebtoken';

const accessSecret = process.env.JWT_ACCESS_SECRET as string;
const refreshSecret = process.env.JWT_REFRESH_SECRET as string;

const accessExpiresIn = process.env.ACCESS_TOKEN_EXPIRES as SignOptions['expiresIn'];
const refreshExpiresIn = process.env.REFRESH_TOKEN_EXPIRES as SignOptions['expiresIn'];

export const signAccessToken = (payload: object) => {
  return jwt.sign(payload, accessSecret, {
    expiresIn: accessExpiresIn,
  });
};

export const signRefreshToken = (payload: object) => {
  return jwt.sign(payload, refreshSecret, {
    expiresIn: refreshExpiresIn,
  });
};
