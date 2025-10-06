import { Router } from "express";
import { GetLetterHeads, UpdateLetterHeadBottom, UpdateLetterHeadTop } from "../controller/configurations.js";

const configuration = Router();

configuration.get('/letterheads', GetLetterHeads)

configuration.post('/letterHeadTop', UpdateLetterHeadTop)
configuration.post('/letterHeadBottom', UpdateLetterHeadBottom)

export default configuration