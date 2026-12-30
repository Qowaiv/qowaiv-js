import { DateOnly } from '@qowaiv/qowaiv';
import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { q } from '../src';
import { QowaivIssueCode } from '../src/QowaivError';
import { expectQowaivIssue, expectValid } from './_helpers';

describe('Date only validation', () => {
    const definition = () => z.object({ dateOfBirth: q.dateOnly() });

    it('reports an invalid date only', () => {
        expectQowaivIssue(
            definition().safeParse({ dateOfBirth: 'not a date' }),
            QowaivIssueCode.invalidDateOnly,
        );
    });

    it('parses a valid date only into a DateOnly', () => {
        const date = expectValid(
            definition().safeParse({ dateOfBirth: '1980-01-01' }),
            DateOnly,
            'dateOfBirth',
        );
        expect(`${date.year}-${date.month}-${date.day}`).toBe('1980-1-1');
    });

    it('is valid when optional', () => {
        const result = z
            .object({ dateOfBirth: q.dateOnly().optional() })
            .safeParse({ dateOfBirth: undefined });
        expect(result.success).toBe(true);
        expect(result.error).toBeUndefined();
    });
});
