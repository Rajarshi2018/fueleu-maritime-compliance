import { Request, Response } from "express";
import  Route  from "../../outbound/mongodb/Route"

//DONE
export const getRoutes = async (req: Request, res: Response) => {
    try {
        const routes = await Route.find();
        return res.status(200).json(routes);
    } catch (error) {
        return res.status(500).json({
            message: "Internal server error",
            error
        });
    }
};

//DONE
export const setBaseline = async (req: Request, res: Response) => {
    try {
        const id = req.params.id as string;
        
        try {
            await Route.updateMany({}, { isBaseline: false });
            await Route.updateOne({ routeId: id }, { isBaseline: true });
            return res.status(200).json({ message: "Baseline set" });
        } catch (error) {
                return res.status(500).json({
                message: "Baseline not updated",
                error
            });
        }

    } catch (error) {
        return res.status(500).json({
            message: "Internal server error",
            error
        });
    }
};

//DONE
export const getComparison = async (req: Request, res: Response) => {
    try {
        const routes = await Route.find();
        const baseline = routes.find(r => r.isBaseline === true);

        if (!baseline) {
            return res.status(400).json({ 
                message: "Baseline route not set" 
            });
        }

        let filteredRoute = [];
        filteredRoute = routes.filter(route => route.routeId !== baseline.routeId )

        return res.status(200).json({
            baseline, // return as an object
            filteredRoute // return as an array of object
        });

    } catch (err) {
        return res.status(500).json({ error: "Comparison calculation failed" });
    }
};