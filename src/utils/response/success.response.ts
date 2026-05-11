import type { Response } from "express";

interface SuccessResponseParams {
  res: Response;
  status?: number;
  message?: string;
  data?: unknown;
}

export const successResponse = async ({
  res,
  status = 200,
  message = "Done",
  data = undefined,
}: SuccessResponseParams): Promise<Response> => {
  return res.status(status).json({ status, message, data });
};