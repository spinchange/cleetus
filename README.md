# Cleetus

> A Jest test runner with personality. Significant personality.

```
Alright boys, hold my beer. We're runnin' some tests.

✓ Well I'll be darned — "should add two numbers" done passed!
✓ "should return null for empty input" passed cleaner than a whistle at the county fair.
✗ Aw hell. "should handle async errors" ain't workin' right.
  Error: expected 42 but received undefined

Dang son. Clean sweep. 2/3 passed. Cleetus is pleased. 🤠
```

## Installation

```bash
npm install --save-dev cleetus
```

Jest is a peer dependency. You need it installed separately.

## Usage

```bash
npx cleetus
```

Pass any Jest args you like:

```bash
npx cleetus --watch
npx cleetus --testPathPattern=auth
npx cleetus --coverage
```

## Why

Because `PASS` and `FAIL` have no soul.

## Who is Cleetus

Cleetus is a test runner. He has boots. He has opinions. He will tell you when your tests fail and he will not be subtle about it.

## License

MIT
