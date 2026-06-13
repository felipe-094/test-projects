const { uppercase, lowercase,firstCharacter} = require('../../src/utils/formatters')

describe('formatters', () => {

    test('uppercase converts text to uppercase', () => {
        expect(uppercase('felipe')).toBe('FELIPE')
    })

    test('lowercase converts text to lowercase', () => {
        expect(lowercase('FELIPE')).toBe('felipe')
    })

    test('firstCharacter returns first letter', () => {
        expect(firstCharacter('felipe')).toBe('f')
    })

})