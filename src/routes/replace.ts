import { Router, Request, Response } from "express";
import { replaceDogWithCat } from "../utils/replacer";

export const router = Router();

router.post("/replace", (req: Request, res: Response) => {
  const { maxReplacements } = req.query;
  const max = maxReplacements ? parseInt(maxReplacements as string, 10) : Infinity;

  try {
    const { result, replacementsDone } = replaceDogWithCat(req.body, max);
    res.json({ success: true, replacementsDone, result });
  } catch (err) {
    res.status(400).json({ success: false, message: "Invalid JSON payload" });
  }
});

export default router;