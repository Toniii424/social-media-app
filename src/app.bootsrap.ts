import { UserRepository } from './DB/repository/user.repo';
import { globalErrorHandler, NotFoundException } from './utils/response/error.response';
import express from "express";
import cors from "cors";
import helmet from "helmet";
import { authRouter, commentsRouter, postRouter, userRouter } from "./modules";
import { corsOptions } from './utils/cors/cors';
import { customRateLimiter } from './utils/ratelimitter/ratelimitter';
import connectionDB from './DB/connectionDB';
import { redisConnection } from './DB/redis/redis.connection';
import { UserModel } from './DB/Models/user.model';



export const bootstrap = async () => {
  const app: express.Express = express();
  // global middlewares
  app.use(cors(corsOptions));
  app.use(express.json());
  app.use(helmet(), customRateLimiter);

  //DB connection
  await connectionDB();
  await redisConnection()

  // base - routing 
  app.get(
    "/",
    (
      req: express.Request,
      res: express.Response,
      next: express.NextFunction,
    ) => {
      res.send("Hello World!");
    },
  );

  //app - routing
  app.use("/auth", authRouter);
  app.use("/user", userRouter);
  app.use("/comments", commentsRouter);
  app.use("/post", postRouter);

  //invalid route handling
  app.use(
    "/dummy",
    (
      req: express.Request,
      res: express.Response,
      next: express.NextFunction,
    ) => {
      throw new NotFoundException('Not found Handler')
    },
  );

const userRepo = new UserRepository(UserModel);
const user = await userRepo.insertMany({
  data: {
    username: "Ali Ahmed",
    email: `${Date.now()}@GMAIL.COM`,
    password: "Ali@123",
    phone: "236546514654",
  },
});
  // global error handling
  app.use(globalErrorHandler);

  const port = process.env.PORT || 3000;
  app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });

  console.log(`Application bootstrapped successfully🔥`);
};




