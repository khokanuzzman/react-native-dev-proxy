declare module 'chalk' {
  interface Chalk {
    (text: string): string;
    blue: Chalk;
    green: Chalk;
    red: Chalk;
    yellow: Chalk;
    gray: Chalk;
    cyan: Chalk;
  }
  
  const chalk: Chalk;
  export = chalk;
}
