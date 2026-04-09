#!/usr/bin/env node
const { spawn } = require('child_process');
const path = require('path');

const reporterPath = path.resolve(__dirname, '../src/reporter.js');
const jestScript = require.resolve('jest/bin/jest', { paths: [process.cwd()] });
const args = ['--reporters', reporterPath, ...process.argv.slice(2)];

const jest = spawn(process.execPath, [jestScript, ...args], {
  stdio: 'inherit',
});

jest.on('close', (code) => process.exit(code));
