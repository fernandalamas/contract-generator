import { Request, Response, NextFunction } from "express";
declare function authMiddleware(req: Request, res: Response, next: NextFunction): Response<any, Record<string, any>> | undefined;
export { authMiddleware };
//# sourceMappingURL=auth.middleware.d.ts.map