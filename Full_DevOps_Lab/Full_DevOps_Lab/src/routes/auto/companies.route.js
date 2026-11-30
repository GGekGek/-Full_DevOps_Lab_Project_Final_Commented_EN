import { Router } from "express";
import {
  getCompanies,
  getCompanyById,
  createCompany,
  updateCompany,
  getCompanyOffers,
  deleteCompany
} from "../../controllers/companies.controller.js";

const router = Router();

router.get("/api/companies", getCompanies);
router.get("/api/companies/:id", getCompanyById);
router.post("/api/companies", createCompany);
router.put("/api/companies/:id", updateCompany);
router.get("/api/companies/:id/offers", getCompanyOffers);
router.delete("/api/companies/:id", deleteCompany);

export default router;
