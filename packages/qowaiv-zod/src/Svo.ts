import { z, type ZodCodec, type ZodCustom, type ZodString } from 'zod';
import { QowaivIssueCode, QowaivMessages } from './QowaivError';

/** The JSON serialization contract shared by all Qowaiv single value objects. */
export interface JsonStringifyable {
    toJSON(): string;
}

/** The runtime shape of a single value object type. */
export interface SvoType<T> {
    readonly prototype: T;
}

type InstanceCheck<T> = new (...args: never[]) => T;

/** A constraint checked on a parsed single value object. */
export interface SvoCheck<T> {
    readonly code: QowaivIssueCode;
    readonly message: string;
    /** Returns `true` when `value` satisfies the constraint. */
    readonly test: (value: T) => boolean;
}

/**
 * A codec from a JSON string to a single value object.
 *
 * Every method disables the check it is mapped to and returns an otherwise
 * identical schema, so methods can be chained: `q.email().ipbased().toplevel()`.
 */
export type SvoSchema<T, M extends string = never> = ZodCodec<ZodString, ZodCustom<T, T>> &
    Record<M, () => SvoSchema<T, M>>;

export interface SvoOptions<T, C extends string = never, M extends string = C> {
    /** The runtime type, used for `instanceof` validation. */
    readonly type: SvoType<T>;
    /** Converts a JSON string into the value; invalid input may throw or return `undefined`. */
    readonly fromJson: (json: string) => T | undefined;
    /** Issue code and message used when the input cannot be converted. */
    readonly code: QowaivIssueCode;
    readonly message?: string;
    /** Named constraints, all enabled by default. */
    readonly checks?: Record<C, SvoCheck<T>>;
    /**
     * Maps each chainable method to the check it disables. When omitted, every
     * check gets a method with the same name. Multiple methods may disable the
     * same check, e.g. `ipbased` and `ipBased`.
     */
    readonly methods?: Record<M, C>;
}

/**
 * Creates a Zod 4 codec for a Qowaiv single value object.
 *
 * Parsing (and `decode`) accepts a string and produces an instance of `T`;
 * `encode` serializes it with `toJSON()`.
 */
export function svo<T extends JsonStringifyable, C extends string = never, M extends string = C>(
    options: SvoOptions<T, C, M>,
): SvoSchema<T, M> {
    const output = z.custom<T>(
        (value): value is T => value instanceof (options.type as unknown as InstanceCheck<T>),
    );
    const checks = Object.entries(options.checks ?? {}) as [C, SvoCheck<T>][];
    const methods = Object.entries(
        options.methods ?? Object.fromEntries(checks.map(([name]) => [name, name])),
    ) as [M, C][];

    const build = (disabled: ReadonlySet<C>): SvoSchema<T, M> => {
        const schema = z.codec(z.string(), output, {
            decode(json, payload) {
                let value: T | undefined;
                try {
                    value = options.fromJson(json);
                } catch {
                    // fromJson implementations throw for unparsable input.
                    value = undefined;
                }

                if (value === undefined) {
                    payload.issues.push(invalid(json, options.code, options.message));
                    return z.NEVER;
                }

                for (const [name, check] of checks) {
                    if (!disabled.has(name) && !check.test(value)) {
                        payload.issues.push(invalid(json, check.code, check.message));
                        return z.NEVER;
                    }
                }
                return value;
            },
            encode(value) {
                return value.toJSON();
            },
        }) as SvoSchema<T, M>;

        for (const [method, check] of methods) {
            Object.defineProperty(schema, method, {
                value: () => build(new Set([...disabled, check])),
                enumerable: false,
            });
        }
        return schema;
    };

    return build(new Set<C>());
}

function invalid(input: unknown, code: QowaivIssueCode, message?: string) {
    return {
        code: 'custom' as const,
        input,
        message: message ?? QowaivMessages[code],
        params: { qowaiv: code },
    };
}
