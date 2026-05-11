import { hash, compare } from "bcrypt";
import { SALT } from "../../config/config.service";

export const genrateHash = async (
  plaintext: string,
  saltRound: number = Number(SALT),
): Promise<string> => {
  return await hash(plaintext, saltRound);
};


export const compareHash = async (
  plaintext: string,
  hashValue: string,
): Promise<boolean> => {
    return await compare(plaintext, hashValue);
};

