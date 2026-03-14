import express from "express";
import { getRoutes, setBaseline, getComparison } from "../../adapters/inbound/http/routesController";
import { computeCB, getAdjustedCB } from "../../adapters/inbound/http/complianceController";
import { bankSurplus, applyBank, getBankRecords } from "../../adapters/inbound/http/bankingController";
import { createPool } from "../../adapters/inbound/http/poolController";
const router = express.Router();

// ##/routes
// GET /routes → all routes
router.get("/routes", getRoutes);

// POST /routes/:id/baseline → set baseline
router.post("/routes/:id/baseline", setBaseline);

// GET /routes/comparison → baseline vs others -> percentDiff` and compliant flags
router.get("/routes/comparison", getComparison);


// ##/compliance
// GET /compliance/cb?shipId&year -> Compute and store CB snapshot
router.get("/compliance/cb", computeCB);

// GET /compliance/adjusted-cb?shipId&year -> Return CB after bank applications
router.get("/compliance/adjusted-cb", getAdjustedCB);


// ## /banking
// GET /banking/records?shipId&year
router.get("/banking/records", getBankRecords);

// POST /banking/bank —> bank positive CB
router.post("/banking/bank", bankSurplus);

// POST /banking/apply —> apply banked surplus -> Validate amount ≤ available banked
router.post("/banking/apply", applyBank);


// ## /pools
// POST /pools
router.post("/pools", createPool);

// 1 GET /routes
// 2 POST /routes/R002/baseline
// 3 GET /routes/comparison

// 4 GET /compliance/cb?shipId=R001&year=2024
// 5 GET /compliance/cb?shipId=R002&year=2024

// 6 POST /banking/bank
// 7 GET /banking/records
// 8 POST /banking/apply

// 9 GET /compliance/adjusted-cb

// 10 POST /pools

export default router;