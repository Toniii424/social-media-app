import { NextFunction, Request, Response } from "express";

type IPRequestData = {
  count: number;
  startTime: number;
};

//192.168.1.1
const ipResponse: Record<string, IPRequestData> = {}; //key string value  object count start time

//array
const blockedIPs: Set<string> = new Set();

const unblockTime: Map<string, NodeJS.Timeout> = new Map();

const RATE_LImIT = 10; //10 requests;
const WINDOW = 5 * 60 * 1000; //5 minutes

export const customRateLimiter = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const ip = req.ip  ;

  if (!ip){
    throw new Error("Unable to determine IP address"); 
  }
  const currentTime = Date.now();

  if (blockedIPs.has(ip)) {
    return res
      .status(403)
      .json({ message: "Too many requests, please try again later." });
  }

  //first time request
  if (!ipResponse[ip]) {
    ipResponse[ip] = { count: 1, startTime: currentTime };
    return next();
  }

  const diff = currentTime - ipResponse[ip].startTime;

  // If window has expired, reset the count and start time
  if (diff > WINDOW) {
    ipResponse[ip] = { count: 1, startTime: currentTime };
    return next();
  }

  // Increment count
  ipResponse[ip].count++;

  // If count exceeds limit, block the IP
  if (ipResponse[ip].count > RATE_LImIT) {
    blockedIPs.add(ip);

    // Set unblock timer if not already set
    if (!unblockTime.has(ip)) {
      const timeout = setTimeout(() => {
        blockedIPs.delete(ip);
        unblockTime.delete(ip);
      }, WINDOW);
      unblockTime.set(ip, timeout);
    }

    return res.status(429).json({ message: "Too many requests, please try again later." });
  }

  next();
};
