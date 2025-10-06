import { Router } from "express";
import { GetAll, GetFurniture, GetGlassware, GetMachinery, GetReactives, GetTools, RegisterLoan } from "../controller/materials.js";

const material = Router()

material.get('/', GetAll)
material.get('/furniture', GetFurniture)
material.get('/glassware', GetGlassware)
material.get('/machinery', GetMachinery)
material.get('/reactives', GetReactives)
material.get('/tools', GetTools)

material.post('/registerLoan', RegisterLoan)

export default material