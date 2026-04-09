const { personality } = require('./personality');

class CleетusReporter {
  constructor(globalConfig, options) {
    this._globalConfig = globalConfig;
    this._options = options;
  }

  onRunStart() {
    console.log('\n' + personality.runStart() + '\n');
  }

  onTestResult(test, testResult) {
    const { testResults, perfStats } = testResult;

    testResults.forEach((result) => {
      if (result.status === 'passed') {
        console.log(personality.pass(result.fullName));
      } else if (result.status === 'failed') {
        console.log(personality.fail(result.fullName));
        result.failureMessages.forEach((msg) => {
          console.log('  ' + msg.split('\n')[0]);
        });
      }
    });

    if (perfStats) {
      const duration = perfStats.end - perfStats.start;
      if (duration > 5000) {
        console.log(personality.slow(test.path, duration));
      }
    }
  }

  onRunComplete(contexts, results) {
    const { numPassedTests, numFailedTests, numTotalTests } = results;
    console.log(personality.summary(numPassedTests, numFailedTests, numTotalTests));
  }
}

module.exports = CleетusReporter;
