declare module 'commander' {
  export interface Command {
    name(name: string): Command;
    description(description: string): Command;
    version(version: string): Command;
    command(name: string): Command;
    option(flags: string, description?: string, defaultValue?: any): Command;
    action(fn: (...args: any[]) => void | Promise<void>): Command;
    parse(): void;
  }
  
  export class Command {
    static createCommand(): Command;
  }
  
  export const Command: typeof Command;
}
