import assert from 'node:assert/strict';
import test from 'node:test';
import { getJwtSecret } from '../config/auth.js';

const withJwtSecret = (value, run) => {
  const previousValue = process.env.JWT_SECRET;

  if (value === undefined) {
    delete process.env.JWT_SECRET;
  } else {
    process.env.JWT_SECRET = value;
  }

  try {
    run();
  } finally {
    if (previousValue === undefined) {
      delete process.env.JWT_SECRET;
    } else {
      process.env.JWT_SECRET = previousValue;
    }
  }
};

test('getJwtSecret rejects a missing secret', () => {
  withJwtSecret(undefined, () => {
    assert.throws(getJwtSecret, /JWT_SECRET must be configured/);
  });
});

test('getJwtSecret rejects a secret shorter than 32 characters', () => {
  withJwtSecret('too-short-secret', () => {
    assert.throws(getJwtSecret, /at least 32 characters/);
  });
});

test('getJwtSecret returns a configured secret', () => {
  const secret = 'a'.repeat(64);

  withJwtSecret(secret, () => {
    assert.equal(getJwtSecret(), secret);
  });
});

test('getJwtSecret trims surrounding whitespace before validation', () => {
  const secret = 'b'.repeat(64);

  withJwtSecret(`  ${secret}  `, () => {
    assert.equal(getJwtSecret(), secret);
  });
});
