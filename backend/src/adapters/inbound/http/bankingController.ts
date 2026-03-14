import { Request, Response } from "express";
import BankEntry from "../../outbound/mongodb/BankEntry";
import ShipCompliance from "../../outbound/mongodb/ShipCompliance";

//DONE
export const bankSurplus = async (req: Request, res: Response) => {

  const { shipId, year } = req.body;
  console.log(req.body);  

  const compliance = await ShipCompliance.findOne({ shipId, year })
  
  if (!compliance) {
    return res.status(404).json({
      message: "Compliance record not found"
    });
  }
  
  const amount = compliance.cb_gco2eq ?? 0
  
  //check positive CB
  if (amount <= 0) {
    return res.status(400).json({ 
      message: "Only positive CB can be banked" 
    });
  }

  const entry = await BankEntry.create({
    shipId,
    year,
    amount_gco2eq: amount
  });

  return res.status(200).json({entry});
};

//DONE
export const applyBank = async (req: Request, res: Response) => {

    const { shipId, year, amount } = req.body
    console.log(req.body);    

    const record = await ShipCompliance.findOne({ 
      shipId, 
      year 
    })
    
    const banked = await BankEntry.find({ year })
    console.log("bank entries:", banked);

    if (banked.length === 0) {
      return res.status(400).json({ message: "No banked surplus" })
    }

    if (!record) {
      return res.status(400).json({ message: "CB record not found" })
    }

    const cb_before = record.cb_gco2eq;
    const applied = amount;
    const current = banked.reduce( (sum: number, b: any) => sum + (b.amount_gco2eq ?? 0), 0 );

    if (cb_before >= 0) {
      return res.status(400).json({
        message: "Banking can only be applied to deficit CB"
      });
    }

    if (amount > current) {
      return res.status(400).json({ message: "Not enough banked CB" });
    }

    const cb_after = cb_before + applied;
    let remainingApply = applied;

    for (const entry of banked) {

      if (remainingApply <= 0) break;

      const available = entry.amount_gco2eq ?? 0;
      const deduct = Math.min(available, remainingApply);
      const newAmount = available - deduct;

      if (newAmount === 0) {
        await BankEntry.deleteOne({ _id: entry._id });
      } else {
        await BankEntry.updateOne(
          { _id: entry._id },
          { amount_gco2eq: newAmount }
        );
      }

      remainingApply -= deduct;
    }

    await ShipCompliance.updateOne(
      { shipId, year },
      { cb_gco2eq: cb_after }
    );

    return res.status(200).json({
      shipId,
      year,
      applied
    })
};

//DONE
export const getBankRecords = async (req: Request, res: Response) => {

  try {
    const shipId = req.query.shipId as string;
    const year = Number(req.query.year);

    try {
      const records = await BankEntry.find({
        shipId,
        year
      });

      if(records.length === 0) {
        return res.status(404).json({
          message: "No records found after finding in the DB"
        })
      }

      return res.status(200).json({records})
    } catch (error) {
      return res.status(404).json({
        message: "Issue in DB.",
        error
      })
    }

  } catch (error) {
    return res.status(500).json({
        message: "Internal server error.",
        error
      })
  }

};