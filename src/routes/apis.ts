import { Router, Request, Response } from "express";

const router = Router();

router.all("/:backend/*", (req: Request, res: Response) => {
  // TODO: Implement ANY /:backend/*
  res.status(501).json({
    error: "Not implemented",
    endpoint: "ANY /:backend/*",
  });
});

export default router;
