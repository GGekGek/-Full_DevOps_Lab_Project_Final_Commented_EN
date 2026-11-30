import mongoose from "mongoose";
import Company from "../models/company.model.js";
import {
  listCompanies,
  findCompany,
  validateCompany,
  addCompany,
  updateCompany as updateCompanyInMemory,
  deleteCompany as deleteCompanyInMemory
} from "../utils/companies.js";
import { listOffers, companyHasOffers } from "../utils/offers.js";
import { httpError } from "../utils/errorHandler.js";

const isDbConnected = () => mongoose.connection.readyState === 1;

export async function getCompanies(req, res, next) {
  try {
    if (!isDbConnected()) {
      return res.status(200).json(listCompanies({ city: req.query.city }));
    }
    const filter = req.query.city
      ? { city: new RegExp(`^${req.query.city}$`, "i") }
      : {};
    const companies = await Company.find(filter);
    res.status(200).json(companies);
  } catch (err) {
    next(err);
  }
}

export async function getCompanyById(req, res, next) {
  try {
    if (!isDbConnected()) {
      const company = findCompany(req.params.id);
      if (!company) return next(httpError(404, "Company not found"));
      return res.status(200).json(company);
    }
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return next(httpError(404, "Company not found"));
    }
    const company = await Company.findById(req.params.id);
    if (!company) return next(httpError(404, "Company not found"));
    res.status(200).json(company);
  } catch (err) {
    next(err);
  }
}

export async function createCompany(req, res, next) {
  try {
    const message = validateCompany(req.body);
    if (message) return next(httpError(400, message));
    if (!isDbConnected()) {
      return res.status(201).json(addCompany(req.body));
    }
    const company = await Company.create(req.body);
    res.status(201).json(company);
  } catch (err) {
    next(err);
  }
}

export async function updateCompany(req, res, next) {
  try {
    if (!isDbConnected()) {
      if (!findCompany(req.params.id)) return next(httpError(404, "Company not found"));
      const message = validateCompany(req.body, { partial: true });
      if (message) return next(httpError(400, message));
      return res.status(200).json(updateCompanyInMemory(req.params.id, req.body));
    }
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return next(httpError(404, "Company not found"));
    }
    const message = validateCompany(req.body, { partial: true });
    if (message) return next(httpError(400, message));
    const company = await Company.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!company) return next(httpError(404, "Company not found"));
    res.status(200).json(company);
  } catch (err) {
    next(err);
  }
}

export async function getCompanyOffers(req, res, next) {
  try {
    if (!isDbConnected()) {
      if (!findCompany(req.params.id)) return next(httpError(404, "Company not found"));
      return res.status(200).json(listOffers({ companyId: req.params.id }));
    }
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return next(httpError(404, "Company not found"));
    }
    const company = await Company.findById(req.params.id);
    if (!company) return next(httpError(404, "Company not found"));
    res.status(200).json(listOffers({ companyId: req.params.id }));
  } catch (err) {
    next(err);
  }
}

export async function deleteCompany(req, res, next) {
  try {
    if (!isDbConnected()) {
      if (!findCompany(req.params.id)) return next(httpError(404, "Company not found"));
      if (companyHasOffers(req.params.id)) {
        return next(httpError(409, "Company still has internship offers; delete them first"));
      }
      deleteCompanyInMemory(req.params.id);
      return res.status(204).end();
    }
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return next(httpError(404, "Company not found"));
    }
    const company = await Company.findById(req.params.id);
    if (!company) return next(httpError(404, "Company not found"));
    if (companyHasOffers(req.params.id)) {
      return next(httpError(409, "Company still has internship offers; delete them first"));
    }
    await Company.findByIdAndDelete(req.params.id);
    res.status(204).end();
  } catch (err) {
    next(err);
  }
}
