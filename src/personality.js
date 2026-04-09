const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

const personality = {
  runStart: () =>
    pick([
      "Alright boys, hold my beer. We're runnin' some tests.",
      "Cleetus is on the job. Git yer boots on.",
      "Time to see what y'all broke. Let's ride.",
      "My cousin Dale said testin' is for cowards. Dale is unemployed.",
    ]),

  pass: (testName) =>
    pick([
      `✓ Well I'll be darned — "${testName}" done passed!`,
      `✓ Shoot yeah! "${testName}" workin' like a brand new tractor.`,
      `✓ Dang son. "${testName}" passed. Mama would be proud.`,
      `✓ "${testName}" passed cleaner than a whistle at the county fair.`,
    ]),

  fail: (testName) =>
    pick([
      `✗ Well shoot. "${testName}" done broke.`,
      `✗ Aw hell. "${testName}" ain't workin' right.`,
      `✗ Boy that ain't right. "${testName}" failed harder than Dale at the county fair.`,
      `✗ "${testName}" failed. Cleetus is disappoint.`,
    ]),

  slow: (filePath, ms) =>
    pick([
      `⏱  Boy howdy, ${path.basename(filePath)} was slower than molasses in January (${ms}ms).`,
      `⏱  Sweet mercy. ${path.basename(filePath)} took ${ms}ms. We ain't got all day.`,
    ]),

  summary: (passed, failed, total) => {
    if (failed === 0) {
      return pick([
        `\nDang son. Clean sweep. ${passed}/${total} passed. Cleetus is pleased. 🤠`,
        `\nWell butter my biscuit — ${passed}/${total} passed. Everything's comin' up Cleetus.`,
        `\nShoot. ${passed}/${total}. Not bad for a buncha nerds.`,
      ]);
    }
    if (passed === 0) {
      return `\nLord have mercy. ${failed}/${total} failed. Everything broke. Cleetus is gonna need a minute. 😔`;
    }
    return `\n${passed} passed, ${failed} failed. We got work to do, partner. 🤠`;
  },
};

const path = require('path');

module.exports = { personality };
