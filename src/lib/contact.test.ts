import { toTelHref } from './contact';

describe('toTelHref', () => {
  it('quita espacios, guiones y paréntesis', () => {
    expect(toTelHref('(+52) 55-1234 5678')).toBe('tel:+525512345678');
  });
});
