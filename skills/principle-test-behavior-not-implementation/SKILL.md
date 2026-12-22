---
name: principle-test-behavior-not-implementation
description: "Apply when you write, change, or keep a test. Assert what the code's users can observe, so that the test fails when that behavior breaks and keeps passing when only the internals change."
disable-model-invocation: true
---

# Test Behavior, Not Implementation

Test what callers can observe through the public interface, such as return values, errors, readable state, and effects on external systems. Calls to private helpers, internal call order, and intermediate data are implementation details.

Judge the test against two imagined edits:

- **Break the behavior.** If the test still passes after a wrong value or a skipped or doubled effect, it proves nothing. Look for loose assertions, expected values computed by the code under test, or assertions on data the test built itself.
- **Change the internals without changing observable results.** If the test fails, it depends on the implementation.

Keep tests that catch the first edit and survive the second. Rewrite or delete the rest. Use concrete inputs and derive each expected value from the requirement. Pair a test that an effect does not occur with a case where it does. Assert the error type callers branch on, not the message.
