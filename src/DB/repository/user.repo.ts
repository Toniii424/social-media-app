
import { Model } from "mongoose";
import { DataBaseRepository } from "../database.repository";
import { IUser } from "../Models/user.model";



export class UserRepository  extends DataBaseRepository<IUser> {
    constructor(protected override readonly model: Model<IUser>) {
        super(model);
    }
}