declare module 'express' {
  import { Request, Response, NextFunction } from 'express';
  
  interface Application {
    use(path: string, handler: (req: Request, res: Response, next: NextFunction) => void): Application;
    use(handler: (req: Request, res: Response, next: NextFunction) => void): Application;
    get(path: string, handler: (req: Request, res: Response) => void): Application;
    listen(port: number, callback?: () => void): any;
  }
  
  interface Request {
    method: string;
    url: string;
    headers: { [key: string]: string | string[] | undefined };
  }
  
  interface Response {
    status(code: number): Response;
    json(obj: any): Response;
    send(text: string): Response;
    on(event: string, handler: () => void): void;
    statusCode: number;
    headersSent: boolean;
  }
  
  interface NextFunction {
    (): void;
  }
  
  function express(): Application;
  export = express;
}
