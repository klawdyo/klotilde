import { describe, test, expect } from 'vitest'
import { Klotilde } from './main.js';

describe('Klotilde', () => {
  test.each([...Array(10)])('Klotilde', () => {

    const k = new Klotilde()
    console.log(k.toString());
    console.log(Klotilde.decode(k.toString()));

  })
})