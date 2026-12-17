import type { Equatable } from '@qowaiv/qowaiv';
import { expect } from 'vitest';

const isEquatable = (value: unknown): value is Equatable =>
    typeof value === 'object' &&
    value !== null &&
    'equals' in value &&
    typeof (value as { equals?: unknown }).equals === 'function';

// Vitest cannot see the `#private` value of a Qowaiv SVO, so plain structural
// comparison treats every instance of a type as equal. Delegate to equals().
expect.addEqualityTesters([
    (actual, expected) => {
        if (isEquatable(actual)) return actual.equals(expected);
        if (isEquatable(expected)) return expected.equals(actual);
        return undefined;
    },
]);
