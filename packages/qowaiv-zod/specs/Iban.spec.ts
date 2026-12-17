import { InternationalBankAccountNumber } from '@qowaiv/qowaiv';
import { describe, expect, it } from 'vitest';
import { z, ZodError } from 'zod';
import { q } from '../src';
import { QowaivIssueCode } from '../src/QowaivError';
import { expectQowaivIssue, expectValid } from './_helpers';

describe('IBAN validation', () => {
    const definition = () => z.object({ iban: q.iban() });

    it('reports an invalid IBAN', () => {
        const result = definition().safeParse({ iban: 'invalid' });

        expect(result.success).toBe(false);
        expect(result.error).toBeInstanceOf(ZodError);
        expectQowaivIssue(result, QowaivIssueCode.invalidIban);
    });

    it('parses a valid IBAN into an InternationalBankAccountNumber', () => {
        const result = definition().safeParse({ iban: 'NL02ABNA0123456789' });
        expect(expectValid(result, InternationalBankAccountNumber, 'iban').toString()).toBe(
            'NL02ABNA0123456789',
        );
    });

    it('is valid when optional', () => {
        const result = z.object({ iban: q.iban().optional() }).safeParse({ iban: undefined });

        expect(result.success).toBe(true);
        expect(result.error).toBeUndefined();
    });
});
