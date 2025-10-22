#!/usr/bin/env node

const { Command } = require('commander');
const chalk = require('chalk');

// Import the CLI functions
const { patchProject } = require('../dist/cli/patch.js');
const { startProxyServer } = require('../dist/cli/server.js');

const program = new Command();

program
  .name('rn-dev-proxy')
  .description('React Native Development Proxy - Auto URL rewriting for local development')
  .version('1.0.0');

program
  .command('patch')
  .description('Patch React Native project for development proxy')
  .option('-p, --project-root <path>', 'Project root directory', process.cwd())
  .option('-f, --force', 'Force overwrite existing configurations')
  .action(async (options) => {
    try {
      await patchProject(options);
    } catch (error) {
      console.error(chalk.red(`❌ Patch failed: ${error.message}`));
      process.exit(1);
    }
  });

program
  .command('start')
  .description('Start development proxy server')
  .option('-p, --port <number>', 'Port number', '9090')
  .option('-t, --target <url>', 'Target URL to proxy to', 'http://localhost:8000')
  .option('--no-dashboard', 'Disable web dashboard')
  .option('--no-log', 'Disable request logging')
  .action(async (options) => {
    try {
      const port = parseInt(options.port);
      const targetUrl = options.target;
      const dashboard = options.dashboard !== false;
      const log = options.log !== false;
      
      await startProxyServer({
        port,
        targetUrl,
        log,
        dashboard
      });
    } catch (error) {
      console.error(chalk.red(`❌ Server failed to start: ${error.message}`));
      process.exit(1);
    }
  });

program.parse();
