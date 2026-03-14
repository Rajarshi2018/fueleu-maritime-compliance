import { Request, Response } from "express";
import Route from "../../outbound/mongodb/Route";
import ShipCompliance from "../../outbound/mongodb/ShipCompliance";
import BankEntry from "../../outbound/mongodb/BankEntry";

//DONE
export const computeCB = async (req: Request, res: Response) => {
  try {

    const shipId = req.query.shipId as string
    const year = Number(req.query.year)

    const route = await Route.findOne({ 
      routeId: shipId,
      year
    })

    if (!route) {
      return res.status(404).json({ message: "Route not found" })
    }

    const TARGET = 89.3368
    const fuel = route.fuelConsumption ?? 0;
    const actual = route.ghgIntensity ?? 0;
    const energy = (fuel * 41000)/1000;

    const cb = (TARGET - actual) * energy;

    try {
      await ShipCompliance.create({
        shipId,
        year,
        cb_gco2eq: cb
      })

      return res.status(200).json({
        shipId,
        year,
        cb_gco2eq: cb
      })
    } catch (error) {
      return res.status(404).json({
        message: "CB calculation not saved in DB.",
        error
      })
    }

  } catch (error) {
    return res.status(500).json({
            message: "Internal server error",
            error
        });
  }
};

//TO BE DONE AFTER BANKING
export const getAdjustedCB = async (req: Request, res: Response) => {
  try {
    
    const shipId = req.query.shipId as string;
    const year = Number(req.query.year);

    const compliance = await ShipCompliance.findOne({
      shipId,
      year
    });

    if (!compliance) {
      return res.status(404).json({
        message: "Compliance record not found"
      });
    }

    const bankEntries = await BankEntry.find({
      shipId,
      year
    });

    const totalBanked = bankEntries.reduce(
      (sum: number, b: any) => sum + b.amount_gco2eq,
      0
    );

    const adjustedCB = Number((compliance.cb_gco2eq + totalBanked).toFixed(2));

    res.json({
      shipId,
      year,
      cb_before: compliance.cb_gco2eq,
      banked: totalBanked,
      cb_after: adjustedCB
    });

  } catch (error) {
    return res.status(500).json({
            message: "Internal server error",
            error
        });
  }
};