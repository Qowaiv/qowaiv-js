import { expect } from 'vitest';
import { isQowaivIssue, QowaivMessages, type QowaivIssueCode, type SvoType } from '../src';

type ParseResult =
    { success: true; data: unknown } | { success: false; error: { issues: unknown[] } };

export function expectQowaivIssue(result: ParseResult, code: QowaivIssueCode): void {
    expect(result.success).toBe(false);
    if (result.success) return;

    expect(result.error.issues).toHaveLength(1);
    const issue = result.error.issues[0];
    expect(isQowaivIssue(issue)).toBe(true);
    if (isQowaivIssue(issue)) {
        expect(issue.params.qowaiv).toBe(code);
        expect(issue.message).toBe(QowaivMessages[code]);
    }
}

export function expectValid<T>(result: ParseResult, type: SvoType<T>, key?: string): T {
    expect(result.success).toBe(true);
    if (!result.success) throw result.error;

    const value = key === undefined ? result.data : (result.data as Record<string, unknown>)[key];
    expect(value).toBeInstanceOf(type);
    return value as T;
}
