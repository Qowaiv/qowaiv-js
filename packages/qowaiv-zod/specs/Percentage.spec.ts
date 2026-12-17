import { Percentage } from '@qowaiv/qowaiv';
import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { q } from '../src';
import { QowaivIssueCode } from '../src/QowaivError';
import { expectQowaivIssue, expectValid } from './_helpers';

describe('Percentage validation', () => {
    const definition = () => z.object({ rate: q.percentage() });

    it('reports an invalid percentage', () => {
        expectQowaivIssue(
            definition().safeParse({ rate: 'not a percentage' }),
            QowaivIssueCode.invalidPercentage,
        );
    });

    it('parses a valid percentage into a Percentage', () => {
        const rate = expectValid(definition().safeParse({ rate: '12.5%' }), Percentage, 'rate');
        expect(rate.equals(Percentage.new(12.5))).toBe(true);
    });

    it('is valid when optional', () => {
        const result = z.object({ rate: q.percentage().optional() }).safeParse({ rate: undefined });
        expect(result.success).toBe(true);
        expect(result.error).toBeUndefined();
    });
});
