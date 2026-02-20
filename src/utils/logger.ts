export const logger = {
  info: (message: string, ...args: any[]) => {
    console.log(JSON.stringify({ level: 'info', message, args }));
  },
  error: (message: string, error?: any, ...args: any[]) => {
    console.error(JSON.stringify({ level: 'error', message, error, args }));
  },
};
