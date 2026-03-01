export class Klotilde {
  static alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  protected _value: string;

  constructor(date?: Date, random?: string) {
    this._value = this.encode(date, random)
  }

  get value(): string {
    return this._value
  }

  toString(): string {
    return this._value;
  }

  /**
   * @param date Data a ser codificada
   * @param random Componente aleatório customizado
   * @returns String codificada
   */
  private encode(date?: Date, random?: string): string {
    const d = date || new Date();

    const pad = (num: number | string, length = 2) => num.toString().padStart(length, '0')
    const year = d.getFullYear().toString();
    const month = pad(d.getMonth() + 1);
    const day = pad(d.getDate());
    const hours = pad(d.getHours());
    const minutes = pad(d.getMinutes());
    const seconds = pad(d.getSeconds());
    const miliseconds = pad(d.getMilliseconds(), 3);
    const rand = random ? pad(random, 10) : pad(Math.floor(Math.random() * 10000000000).toString(), 10)


    const meupa = [year, month, day, hours, minutes, seconds, miliseconds, rand]
    let num = BigInt(meupa.join(''));

    let result = '';


    while (num > 0n) {
      result = Klotilde.alphabet[Number(num % 64n)] + result;
      num /= 64n;
    }

    return result || Klotilde.alphabet[0]!;

  }

  /**
   * Faz o decode da string Klotilde para o formato Date
   * 
   * @param encoded String Klotilde
   * @returns Data decodificada
   */
  static decode(encoded: string): KlotildeDecoded {


    // Converter a string base64 de volta para BigInt
    let num = 0n;
    for (let i = 0; i < encoded.length; i++) {
      const charIndex = Klotilde.alphabet.indexOf(encoded[i]!);
      num = num * 64n + BigInt(charIndex);
    }

    // Converter BigInt para string e extrair os componentes
    const numStr = num.toString();

    // Remover os últimos 10 dígitos (rand)
    const dateStr = numStr.slice(0, -10);

    // Extrair componentes da data
    // Formato: YYYYMMDDHHmmssμμμμμμ
    const year = parseInt(dateStr.slice(0, 4));
    const month = parseInt(dateStr.slice(4, 6)) - 1; // Mês é 0-indexed no Date
    const day = parseInt(dateStr.slice(6, 8));
    const hours = parseInt(dateStr.slice(8, 10));
    const minutes = parseInt(dateStr.slice(10, 12));
    const seconds = parseInt(dateStr.slice(12, 14));
    const milliseconds = parseInt(dateStr.slice(14, 17)); // Extrair exatamente 3 dígitos de milissegundos

    // Criar e retornar o objeto Date
    const date = new Date(year, month, day, hours, minutes, seconds, milliseconds);

    return {
      date,
      random: numStr.slice(-10)
    };
  }

}

export interface KlotildeDecoded {
  date: Date;
  random: string;
}