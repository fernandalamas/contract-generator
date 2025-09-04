import { Request, Response, NextFunction } from "express";
declare class ContractsController {
    create(req: Request, res: Response, next: NextFunction): Promise<Response<any, Record<string, any>> | undefined>;
}
export { ContractsController };
//# sourceMappingURL=contracts.controller.d.ts.map