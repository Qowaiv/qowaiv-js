import { describe, expect, it, test } from 'vitest';
import { Percentage, Unparsable } from '../src';

function percent(n: number): Percentage {
    return Percentage.new(n);
}

describe('Percentage', () => {

    it('sign is +1 for positive', () => {
        const svo = percent(3.14);
        expect(svo.sign()).toBe(+1);
    });

    it('sign is -1 for negative', () => {
        const svo = percent(-3.14);
        expect(svo.sign()).toBe(-1);
    });

    it('sign is 0 for negative', () => {
        expect(Percentage.Zero.sign()).toBe(0);
    });

    it('abs is postive value for negative', () =>{
        const svo = percent(-3.14);
        expect(svo.abs()).toEqual(percent(3.14));
    });

    it('equals same value is true', () => {

        expect(percent(12.1)).toEqual(percent(12.1));
    });

    it('equals different values is false', () => {

        expect(percent(12.1)).not.toEqual(percent(13.1));
    });

    it('rounds based on the number of digts', () => {

        const svo = percent(31.41592653589793);

        expect(svo.round(-1)).toEqual(percent(30));
        expect(svo.round(+0)).toEqual(percent(31));
        expect(svo.round(+1)).toEqual(percent(31.4));
        expect(svo.round(+2)).toEqual(percent(31.42));
        expect(svo.round(+3)).toEqual(percent(31.416));
        expect(svo.round(+4)).toEqual(percent(31.4159));
    });

    it('formats based on options', () =>{

        const svo = percent(31.41592653589793);
        expect(svo.format('nl', { maximumFractionDigits: 1, symbol: '‰' })).toBe("314,2‰");
    });

    it('formats with defaults', () =>{

        const svo = percent(31.41592653589793);
        expect(svo.format('en')).toBe("31.416%");
    });

    it('convert to JSON as percentage string', () =>{
        const svo = percent(31.41592653589793);
        expect(svo.toJSON()).toBe("31.41592653589793%");
    });

    test.each([
        '3.25',
        '3.250',
        '3.25%',
        '%3.25',
        '32.5‰',
        '325‱',
    ])('parses %s as 3.25%', (s) => {
        const svo = Percentage.parse(s);
        expect(svo).toEqual(percent(3.25));
    });

    test.each([
        '%3.14%',
        ' ',
        '\t',
        '',
        null,
        undefined,
    ])('parses %s as undefined', (s) => {
        const svo = Percentage.tryParse(s);
        expect(svo).toBeInstanceOf(Unparsable);
    });

    it('can not be created from NaN', () => {
        expect(() => Percentage.new(Number.NaN)).toThrow();
    })
});
