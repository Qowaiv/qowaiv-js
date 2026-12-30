import { PostalCode } from '@qowaiv/qowaiv';
import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { q } from '../src';
import { QowaivIssueCode } from '../src/QowaivError';
import { expectQowaivIssue, expectValid } from './_helpers';

describe('Postal code validation', () => {
    const definition = () => z.object({ postalCode: q.postalCode() });

    it('reports an invalid postal code', () => {
        expectQowaivIssue(
            definition().safeParse({ postalCode: 'x' }),
            QowaivIssueCode.invalidPostalCode,
        );
    });

    it('parses a valid postal code into a PostalCode', () => {
        const result = definition().safeParse({ postalCode: '1234 AB' });
        expect(expectValid(result, PostalCode, 'postalCode').toString()).toBe('1234AB');
    });

    it('is valid when optional', () => {
        const result = z
            .object({ postalCode: q.postalCode().optional() })
            .safeParse({ postalCode: undefined });
        expect(result.success).toBe(true);
        expect(result.error).toBeUndefined();
    });
});
