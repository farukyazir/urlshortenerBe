import express from "express";
import { getAllUrls, getDashBoardStats, getGraphData, redirectUrl, shortenUrl } from "../controllers/url.controller.js";
import verifyToken from "../middleware/verifyToken.js";

const router = express.Router();

router.post("/shorten",verifyToken, shortenUrl);
router.get("/analytics",verifyToken,getGraphData);
router.get("/stats",verifyToken,getDashBoardStats);
router.get("/getallurls",verifyToken,getAllUrls);
router.get("/:code", redirectUrl);

export default router;
