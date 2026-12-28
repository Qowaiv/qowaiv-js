/**
 * Issue codes used by the Qowaiv Zod schemas.
 *
 * They are exposed on `params.qowaiv` of a Zod `custom` issue, so callers can
 * distinguish validation failures without relying on their message.
 */
export const QowaivIssueCode = {
    invalidGuid: 'invalid_guid',
    invalidEmailAddress: 'invalid_email_address',
    invalidEmailAddressIpBased: 'invalid_email_address_ip_based',
    invalidEmailAddressSingleLabelDomain: 'invalid_email_address_single_label_domain',
    invalidIban: 'invalid_iban',
    invalidDateOnly: 'invalid_date_only',
    invalidPercentage: 'invalid_percentage',
    invalidPostalCode: 'invalid_postal_code',
} as const;

export type QowaivIssueCode = (typeof QowaivIssueCode)[keyof typeof QowaivIssueCode];

export const QowaivMessages: Readonly<Record<QowaivIssueCode, string>> = {
    [QowaivIssueCode.invalidGuid]: 'Invalid GUID',
    [QowaivIssueCode.invalidEmailAddress]: 'Invalid email address',
    [QowaivIssueCode.invalidEmailAddressIpBased]: 'IP-based email address not allowed',
    [QowaivIssueCode.invalidEmailAddressSingleLabelDomain]:
        'Single label domain email address not allowed',
    [QowaivIssueCode.invalidIban]: 'Invalid IBAN',
    [QowaivIssueCode.invalidDateOnly]: 'Invalid date only',
    [QowaivIssueCode.invalidPercentage]: 'Invalid percentage',
    [QowaivIssueCode.invalidPostalCode]: 'Invalid postal code',
};

/** A Zod custom issue carrying a Qowaiv issue code. */
export interface QowaivIssue {
    readonly code: 'custom';
    readonly params: { qowaiv: QowaivIssueCode };
    readonly input?: unknown;
    readonly path: PropertyKey[];
    readonly message: string;
}

/** Determines whether a Zod issue is an issue produced by a Qowaiv schema. */
export function isQowaivIssue(issue: unknown): issue is QowaivIssue {
    if (typeof issue !== 'object' || issue === null) return false;

    const candidate = issue as { code?: unknown; params?: unknown };
    if (candidate.code !== 'custom') return false;
    if (typeof candidate.params !== 'object' || candidate.params === null) return false;

    const code = (candidate.params as Record<string, unknown>).qowaiv;
    return typeof code === 'string' && Object.keys(QowaivMessages).includes(code);
}
