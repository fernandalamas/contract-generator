import { Request, Response } from "express";
declare class AuthController {
    signup(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    signin(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
}
export { AuthController };
//# sourceMappingURL=auth.controller.d.ts.map