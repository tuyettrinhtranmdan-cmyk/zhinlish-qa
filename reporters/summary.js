const fs = require('fs');

// Knows from the message of knownBug() that a bug is gone
const isFixed = (test) => /BUG-\d+ is fixed/.test(test.results.at(-1)?.error?.message || '');

// Counts flaky tests and tests for open bugs apart from real passes.
// In GitHub Actions the table also appears on the page of the run.
class SummaryReporter {
  onBegin(config, suite) { this.suite = suite; }

  onEnd() {
    const count = { passed: 0, flaky: 0, known: 0, fixed: 0, failed: 0, skipped: 0 };
    for (const test of this.suite.allTests()) {
      const known = test.tags.includes('@known-bug');
      const outcome = test.outcome();
      if (outcome === 'skipped') count.skipped++;
      else if (outcome === 'flaky') count.flaky++;
      else if (outcome === 'expected') count[known ? 'known' : 'passed']++;
      else count[isFixed(test) ? 'fixed' : 'failed']++;
    }
    const rows = [
      ['Passed', count.passed],
      ['Flaky (passed only after a retry)', count.flaky],
      ['Known bug, still open', count.known],
      ['Known bug, now fixed (update the test)', count.fixed],
      ['Failed', count.failed],
      ['Skipped', count.skipped],
    ];
    console.log('\nSummary');
    for (const [name, n] of rows) console.log(`  ${String(n).padStart(3)}  ${name}`);
    if (process.env.GITHUB_STEP_SUMMARY) {
      const table = rows.map(([name, n]) => `| ${name} | ${n} |`).join('\n');
      fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `## Test results\n\n| Result | Tests |\n|---|---|\n${table}\n`);
    }
  }
}

module.exports = SummaryReporter;
