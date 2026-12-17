import { EmailAddress } from '@qowaiv/qowaiv';
import { describe, expect, it } from 'vitest';
import { z, ZodError } from 'zod';
import { q } from '../src';
import { QowaivIssueCode } from '../src/QowaivError';
import { expectQowaivIssue, expectValid } from './_helpers';

describe('Email address validation', () => {
    const definition = (schema = q.email()) => z.object({ emailAddress: schema });

    it('reports an invalid email address', () => {
        const result = definition().safeParse({ emailAddress: 'invalid' });

        expect(result.success).toBe(false);
        expect(result.error).toBeInstanceOf(ZodError);
        expectQowaivIssue(result, QowaivIssueCode.invalidEmailAddress);
    });

    it('rejects IP-based email addresses by default', () => {
        expectQowaivIssue(
            definition().safeParse({ emailAddress: 'ip@0.0.0.0' }),
            QowaivIssueCode.invalidEmailAddressIpBased,
        );
    });

    it('rejects single label domains by default', () => {
        expectQowaivIssue(
            definition().safeParse({ emailAddress: 'valid@localhost' }),
            QowaivIssueCode.invalidEmailAddressSingleLabelDomain,
        );
    });

    it('parses a valid email address into an EmailAddress', () => {
        const result = definition().safeParse({ emailAddress: 'valid@email.com' });
        expect(expectValid(result, EmailAddress, 'emailAddress').toString()).toBe(
            'valid@email.com',
        );
    });

    it('allows IP-based email addresses via ipBased()', () => {
        const result = definition(q.email().ipBased()).safeParse({
            emailAddress: 'valid@0.0.0.0',
        });
        expect(expectValid(result, EmailAddress, 'emailAddress').isIPBased).toBe(true);
    });

    it('allows single label domains via singleLabelDomain()', () => {
        const result = definition(q.email().singleLabelDomain()).safeParse({
            emailAddress: 'valid@localhost',
        });
        expect(expectValid(result, EmailAddress, 'emailAddress').hasSingleLabelDomain).toBe(true);
    });

    it('allows IP-based email addresses via ipbased()', () => {
        const result = definition(q.email().ipbased()).safeParse({
            emailAddress: 'valid@0.0.0.0',
        });
        expect(expectValid(result, EmailAddress, 'emailAddress').isIPBased).toBe(true);
    });

    it('allows single label domains via toplevel()', () => {
        const result = definition(q.email().toplevel()).safeParse({
            emailAddress: 'valid@localhost',
        });
        expect(expectValid(result, EmailAddress, 'emailAddress').hasSingleLabelDomain).toBe(true);
    });

    it('allows both extra validations to be dropped by chaining', () => {
        const schema = q.email().ipbased().toplevel();

        const ipBased = definition(schema).safeParse({ emailAddress: 'valid@0.0.0.0' });
        expect(expectValid(ipBased, EmailAddress, 'emailAddress').isIPBased).toBe(true);

        const singleLabel = definition(schema).safeParse({ emailAddress: 'valid@localhost' });
        expect(expectValid(singleLabel, EmailAddress, 'emailAddress').hasSingleLabelDomain).toBe(
            true,
        );
    });

    it('drops only the corresponding validation', () => {
        expectQowaivIssue(
            definition(q.email().ipbased()).safeParse({ emailAddress: 'valid@localhost' }),
            QowaivIssueCode.invalidEmailAddressSingleLabelDomain,
        );
        expectQowaivIssue(
            definition(q.email().toplevel()).safeParse({ emailAddress: 'valid@0.0.0.0' }),
            QowaivIssueCode.invalidEmailAddressIpBased,
        );
    });

    it('is valid when optional', () => {
        const result = definition(q.email().optional()).safeParse({
            emailAddress: undefined,
        });
        expect(result.success).toBe(true);
        expect(result.error).toBeUndefined();
    });
});
