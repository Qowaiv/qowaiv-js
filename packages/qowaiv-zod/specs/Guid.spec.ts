import { Guid } from '@qowaiv/qowaiv';
import { describe, expect, it } from 'vitest';
import { z, ZodError } from 'zod';
import { q } from '../src';
import { QowaivIssueCode } from '../src/QowaivError';
import { expectQowaivIssue, expectValid } from './_helpers';

describe('GUID validation', () => {
    const definition = () => z.object({ guid: q.guid() });

    it('reports an invalid GUID', () => {
        const result = definition().safeParse({ guid: 'invalid' });

        expect(result.success).toBe(false);
        expect(result.error).toBeInstanceOf(ZodError);
        expectQowaivIssue(result, QowaivIssueCode.invalidGuid);
    });

    it('parses a valid GUID into a Guid', () => {
        const result = definition().safeParse({
            guid: '85ef8f9c-cdf4-48c8-9512-a4a30e38b1fa',
        });

        const guid = expectValid(result, Guid, 'guid');
        expect(guid.equals(Guid.parse('85EF8F9C-CDF4-48C8-9512-A4A30E38B1FA'))).toBe(true);
    });

    it('is valid when optional', () => {
        const result = z.object({ guid: q.guid().optional() }).safeParse({ guid: undefined });

        expect(result.success).toBe(true);
        expect(result.error).toBeUndefined();
    });

    it('encodes a Guid back to a string', () => {
        const guid = Guid.parse('85ef8f9c-cdf4-48c8-9512-a4a30e38b1fa');
        expect(q.guid().encode(guid)).toBe('85EF8F9C-CDF4-48C8-9512-A4A30E38B1FA');
    });
});
