import { Request, Response } from "express";
import  shipCompliance  from "../../outbound/mongodb/ShipCompliance"
import  Pool  from "../../outbound/mongodb/Pool";
import PoolMember from "../../outbound/mongodb/PoolMember";

export const createPool = async (req: Request, res: Response) => {

  const { shipIds, year } = req.body;

  const records = await shipCompliance.find({
    shipId: { $in: shipIds },
    year
  });

  if (records.length === 0) {
    return res.status(400).json({ message: "No compliance records found" });
  }

 // 2️⃣ validate ΣCB ≥ 0
  const total = records.reduce((s: number, r: any) => s + (r.cb_gco2eq ?? 0), 0);

  if (total < 0) {
    return res.status(400).json({
      message: "Pool invalid: total CB must be >= 0"
    });
  }

  // 3️⃣ convert to members
  let members = records.map((r: any) => ({
    shipId: r.shipId,
    cb_before: r.cb_gco2eq,
    cb_after: r.cb_gco2eq
  }));

  // 4️⃣ sort by CB desc
  members.sort((a: any, b: any) => b.cb_before - a.cb_before);

  // 5️⃣ greedy allocation
  for (let i = 0; i < members.length; i++) {

    if (members[i].cb_after <= 0) continue;

    for (let j = 0; j < members.length; j++) {

      if (members[j].cb_after >= 0) continue;

      const transfer = Math.min(
        members[i].cb_after,
        Math.abs(members[j].cb_after)
      );

      members[i].cb_after -= transfer;
      members[j].cb_after += transfer;

      if (members[i].cb_after === 0) break;
    }
  }

  // 6️⃣ create pool
  const pool = await Pool.create({
    year,
    created_at: new Date()
  });

  // 7️⃣ insert pool_members
  const poolMembers = members.map((m: any) => ({
    poolId: pool._id,
    shipId: m.shipId,
    cb_before: m.cb_before,
    cb_after: m.cb_after
  }));

  await PoolMember.insertMany(poolMembers);

  // 8️⃣ return result
  res.json({
    pool_id: pool._id,
    members: poolMembers
  });

};