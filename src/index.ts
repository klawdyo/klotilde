export class Klotilde {
  static alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  protected _value: string;

  constructor() {
    this._value = this.encode()
  }

  get value(): string {
    return this._value
  }

  toString(): string {
    return this._value;
  }

  private encode(): string {
    const d = new Date();

    const pad = (num: number | string, length = 2) => num.toString().padStart(length, '0')
    const year = d.getFullYear().toString();
    const month = pad(d.getMonth() + 1);
    const day = pad(d.getDate());
    const hours = pad(d.getHours());
    const minutes = pad(d.getMinutes());
    const seconds = pad(d.getSeconds());
    const miliseconds = pad(d.getMilliseconds(), 6);
    const rand = pad((Math.random() * 999).toString().split('.')[0]!, 4)
    // console.log('Rand:', rand);


    const meupa = [year, month, day, hours, minutes, seconds, miliseconds, rand]
    let num = BigInt(meupa.join(''));

    let result = '';


    while (num > 0n) {
      result = Klotilde.alphabet[Number(num % 64n)] + result;
      num /= 64n;
    }

    return result || Klotilde.alphabet[0]!;

  }

  static decode(encoded: string): Date {


    // Converter a string base64 de volta para BigInt
    let num = 0n;
    for (let i = 0; i < encoded.length; i++) {
      const charIndex = Klotilde.alphabet.indexOf(encoded[i]!);
      num = num * 64n + BigInt(charIndex);
    }

    // Converter BigInt para string e extrair os componentes
    const numStr = num.toString();

    // Remover os últimos 4 dígitos (rand) - desconsiderando conforme solicitado
    const dateStr = numStr.slice(0, -4);

    // Extrair componentes da data
    // Formato: YYYYMMDDHHmmssμμμμμμ
    const year = parseInt(dateStr.slice(0, 4));
    const month = parseInt(dateStr.slice(4, 6)) - 1; // Mês é 0-indexed no Date
    const day = parseInt(dateStr.slice(6, 8));
    const hours = parseInt(dateStr.slice(8, 10));
    const minutes = parseInt(dateStr.slice(10, 12));
    const seconds = parseInt(dateStr.slice(12, 14));
    const milliseconds = parseInt(dateStr.slice(14, 20)) / 1000; // Converter para milissegundos

    // Criar e retornar o objeto Date
    const date = new Date(year, month, day, hours, minutes, seconds, milliseconds);

    return date;
  }

}