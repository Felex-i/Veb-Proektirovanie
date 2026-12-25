const { isValidEmail, isValidPassword, isValidAge } = require('./validators');

describe('isValidEmail', () => {
  test('корректный email возвращает true', () => {
    expect(isValidEmail('student@example.com')).toBe(true);
  });
  test('без точки в домене возвращает false', () => {
    expect(isValidEmail('student@example')).toBe(false);
  });
  test('без символа @ возвращает false', () => {
    expect(isValidEmail('studentexample.com')).toBe(false);
  });
  test('null возвращает false', () => {
    expect(isValidEmail(null)).toBe(false);
  });
  test('число возвращает false', () => {
    expect(isValidEmail(123)).toBe(false);
  });
});

describe('isValidPassword', () => {
  // Требование: пароль длиной не менее 8 символов с буквой и цифрой корректен.
  test('корректный пароль возвращает true', () => {
    expect(isValidPassword('abc12345')).toBeTruthy();
  });
  // Требование: пароль длиной 7 символов короче минимально допустимой длины.
  test('длина 7 — граница, false', () => {
    expect(isValidPassword('abc1234')).toBe(false);
  });
  // Требование: пароль длиной 8 символов с буквой и цифрой допустим.
  test('длина 8 — граница, true', () => {
    expect(isValidPassword('abcd1234')).toBeTruthy();
  });
  // Требование: пароль должен содержать хотя бы одну цифру.
  test('без цифр возвращает false', () => {
    expect(isValidPassword('abcdefgh')).toBeFalsy();
  });
  // Требование: пароль должен содержать хотя бы одну букву.
  test('без букв возвращает false', () => {
    expect(isValidPassword('12345678')).toBeFalsy();
  });
  // Требование: аргумент должен быть строкой, null не является допустимым типом.
  test('null возвращает false', () => {
    expect(isValidPassword(null)).toBeFalsy();
  });
  // Требование: аргумент должен быть строкой, undefined не является допустимым типом.
  test('undefined возвращает false', () => {
    expect(isValidPassword(undefined)).toBeFalsy();
  });
  // Требование: аргумент должен быть строкой, число не является допустимым типом.
  test('число возвращает false', () => {
    expect(isValidPassword(12345678)).toBeFalsy();
  });
  // Требование: аргумент должен быть строкой, объект не является допустимым типом.
  test('объект возвращает false', () => {
    expect(isValidPassword({ password: 'abc12345' })).toBeFalsy();
  });
});

describe('isValidAge', () => {
  test('14 — нижняя граница, true', () => {
    expect(isValidAge(14)).toBe(true);
  });
  test('13 — ниже границы, false', () => {
    expect(isValidAge(13)).toBe(false);
  });
  test('120 — верхняя граница, true', () => {
    expect(isValidAge(120)).toBe(true);
  });
  test('121 — выше границы, false', () => {
    expect(isValidAge(121)).toBe(false);
  });
  test('дробное число возвращает false', () => {
    expect(isValidAge(14.5)).toBe(false);
  });
  test('строка возвращает false', () => {
    expect(isValidAge('25')).toBe(false);
  });
  test('undefined возвращает false', () => {
    expect(isValidAge(undefined)).toBe(false);
  });
});