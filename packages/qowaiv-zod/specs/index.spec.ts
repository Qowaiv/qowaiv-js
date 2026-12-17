import {
    DateOnly,
    EmailAddress,
    Guid,
    InternationalBankAccountNumber,
    Percentage,
    PostalCode,
} from '@qowaiv/qowaiv';
import { describe, expect, expectTypeOf, it } from 'vitest';
import { z } from 'zod';
import { q } from '../src';

describe('q', () => {
    it('exposes all supported single value objects', () => {
        expect(Object.keys(q).sort()).toEqual([
            'dateOnly',
            'email',
            'guid',
            'iban',
            'percentage',
            'postalCode',
        ]);
    });

    it('types the parsed values as their Qowaiv types', () => {
        const definition = z.object({
            id: q.guid(),
            emailAddress: q.email(),
            iban: q.iban(),
            dateOfBirth: q.dateOnly(),
            rate: q.percentage(),
            postalCode: q.postalCode(),
        });

        type Definition = z.infer<typeof definition>;
        expectTypeOf<Definition['id']>().toEqualTypeOf<Guid>();
        expectTypeOf<Definition['emailAddress']>().toEqualTypeOf<EmailAddress>();
        expectTypeOf<Definition['iban']>().toEqualTypeOf<InternationalBankAccountNumber>();
        expectTypeOf<Definition['dateOfBirth']>().toEqualTypeOf<DateOnly>();
        expectTypeOf<Definition['rate']>().toEqualTypeOf<Percentage>();
        expectTypeOf<Definition['postalCode']>().toEqualTypeOf<PostalCode>();

        const result = definition.parse({
            id: '85ef8f9c-cdf4-48c8-9512-a4a30e38b1fa',
            emailAddress: 'valid@email.com',
            iban: 'NL02ABNA0123456789',
            dateOfBirth: '1980-01-01',
            rate: '12.5%',
            postalCode: '1234 AB',
        });

        expect(result.id).toBeInstanceOf(Guid);
        expect(result.emailAddress).toBeInstanceOf(EmailAddress);
        expect(result.iban).toBeInstanceOf(InternationalBankAccountNumber);
        expect(result.dateOfBirth).toBeInstanceOf(DateOnly);
        expect(result.rate).toBeInstanceOf(Percentage);
        expect(result.postalCode).toBeInstanceOf(PostalCode);
    });
});
