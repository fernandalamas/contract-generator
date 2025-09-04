import { Request, Response, NextFunction } from "express";
declare class UserController {
    getContracts(req: Request, res: Response, next: NextFunction): Promise<Response<any, Record<string, any>> | undefined>;
}
export { UserController };
//# sourceMappingURL=user.controller.d.ts.map