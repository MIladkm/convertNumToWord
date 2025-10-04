import {Injectable} from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class NumberToWordsService {
  units: string[] = [
    '',
    'یک',
    'دو',
    'سه',
    'چهار',
    'پنج',
    'شش',
    'هفت',
    'هشت',
    'نه',
  ];
  units10To20: string[] = [
    '',
    'یازده',
    'دوازده',
    'سیزده',
    'چهارده',
    'پانزده',
    'شانزده',
    'هفده',
    'هجده',
    'نوزده',
  ];
  tens: string[] = [
    '',
    'ده',
    'بیست',
    'سی',
    'چهل',
    'پنجاه',
    'شصت',
    'هفتاد',
    'هشتاد',
    'نود',
  ];
  hundreds: string[] = [
    ' ',
    'صد ',
    'دویست ',
    'سیصد ',
    'چهارصد ',
    'پانصد ',
    'شش صد ',
    'هفت صد ',
    'هشت صد ',
    'نه صد ',
  ];

  Num2persian(num: number): string {
    let convert2: string[] = num.toString().split('');
    let rial;

    if (num.toString().split('').pop() == '') {
      rial = '';
    } else if (num.toString().split('').pop() == ' ') {
      rial = '';
    } else if (num.toString().split('').pop() == '0') {
      rial = '';
    } else {
      rial = this.units[num.toString().split('').pop()] + ' ریال ';
    }

    console.log(
      num.toString().split('').pop(),
      "num.toString().split('').pop()num.toString().split('').pop()"
    );
    let toman2: any = convert2.slice(0, -1).join('');
    let toman;
    let numberPart: string[][] | any = [[], [], []];
    toman = this.convertStringToArray(+toman2, 3);
    switch (toman.length) {
      case 1:
        switch (toman[0].length) {
          case 1:
            numberPart[0] = this.calculateUnits(toman[0]);
            break;

          case 2:
            numberPart[0] = this.calculateTens(toman[0]);
            break;

          case 3:
            numberPart[0] = this.calculateHundreds(toman[0]);
            break;
        }
        break;
      case 2:
        switch (toman[0].length) {
          case 1:
            numberPart[0] = this.calculateUnits(toman[0]);
            numberPart[1] = 'هزار';
            numberPart[2] = this.calculateHundreds(toman[1]).length == 0 ? '' : ' و ';
            numberPart[3] = this.calculateHundreds(toman[1]);

            break;

          case 2:
            numberPart[0] = this.calculateTens(toman[0]);
            numberPart[1] = 'هزار';
            numberPart[2] = this.calculateHundreds(toman[1]).length == 0 ? '' : ' و ';
            numberPart[3] = this.calculateHundreds(toman[1]);

            break;

          case 3:
            numberPart[0] = this.calculateHundreds(toman[0]);
            numberPart[1] = 'هزار';
            numberPart[2] = this.calculateHundreds(toman[1]).length == 0 ? '' : ' و ';
            numberPart[3] = this.calculateHundreds(toman[1]);

            break;
        }

        break;
      case 3:
        switch (toman[0].length) {
          case 1:
            numberPart[0] = this.calculateUnits(toman[0]);
            numberPart[1] = 'میلیون';
            numberPart[2] = this.calculateHundreds(toman[1]).length == 0 ? '' : ' و ';
            numberPart[3] = this.calculateHundreds(toman[1]);
            numberPart[4] = this.calculateHundreds(toman[1]).length == 0 ? '' : 'هزار';
            numberPart[5] = this.calculateHundreds(toman[2]).length == 0 ? '' : ' و ';
            numberPart[6] = this.calculateHundreds(toman[2]);
            break;

          case 2:
            numberPart[0] = this.calculateTens(toman[0]);
            numberPart[1] = this.calculateHundreds(toman[0]).length == 0 ? '' : 'میلیون';
            numberPart[2] = this.calculateHundreds(toman[1]).length == 0 ? '' : ' و ';
            numberPart[3] = this.calculateHundreds(toman[1]);
            numberPart[4] = this.calculateHundreds(toman[1]).length == 0 ? '' : 'هزار';
            numberPart[5] = this.calculateHundreds(toman[2]).length == 0 ? '' : ' و ';
            numberPart[6] = this.calculateHundreds(toman[2]);
            break;
          case 3:
            numberPart[0] = this.calculateHundreds(toman[0]);
            numberPart[1] = this.calculateHundreds(toman[0]).length == 0 ? '' : 'میلیون';
            numberPart[2] = this.calculateHundreds(toman[1]).length == 0 ? '' : ' و ';
            numberPart[3] = this.calculateHundreds(toman[1]);
            numberPart[4] = this.calculateHundreds(toman[1]).length == 0 ? '' : 'هزار';
            numberPart[5] = this.calculateHundreds(toman[2]).length == 0 ? '' : ' و ';
            numberPart[6] = this.calculateHundreds(toman[2]);
            break;
        }
    }

    let tomanString;
    if (this.flattenArray(numberPart).length == 0) {
      tomanString = '';
    } else {
      tomanString = rial ? 'تومان ' + ' و ' : 'تومان';
    }

    return this.flattenArray(numberPart).join(' ')
      ? this.flattenArray(numberPart).join(' ') + ' ' + tomanString + rial
      : rial;
  }

  private convertStringToArray(num: number, chunkSize: number): number[][] {
    const result: number[][] = [];
    let currentArray = Array.from(num.toString());
    for (let i = currentArray.length - 1; i >= 0; i -= chunkSize) {
      // Slice a chunk from the right side
      const chunk = currentArray
        .slice(Math.max(0, i - chunkSize + 1), i + 1)
        .map(Number);
      result.unshift(chunk); // Add the chunk to the beginning of the result array
    }
    return result;
  }

  calculateUnits(i: string[]) {
    // we know this two if do same thing
    if (+i[0] == 0) {
      return [this.units[0]];
    } else if (+i[0] > 0) {
      return [this.units[+i[0]]];
    }
  }

  calculateBetweenTenTillTwenty(i: string[]) {
    return [this.units10To20[i[1]]];
  }

  calculateTens(i: string[]) {
    if (+i[0] == 0) {
      return [this.tens[0], this.calculateUnits(i.slice(-1))];
    } else if (+i[0] > 0) {
      if (+i[0] == 1 && +i[1] !== 0) {
        return [this.calculateBetweenTenTillTwenty(i)];
      } else if (+i[0] == 1 && +i[1] == 0) {
        return [this.tens[i[0]], this.calculateUnits(i.slice(-1))];
      } else if (+i[0] > 1 && +i[1] > 0) {
        return [this.tens[i[0]], ' و ', this.calculateUnits(i.slice(-1))];
      } else if (+i[0] > 1 && +i[1] == 0) {
        return [this.tens[i[0]]];
      }
    }
  }

  calculateHundreds(i: string[]) {
    if (+i[0] == 0 && +i[1] == 0 && +i[2] == 0) {
      return [];
    } else if (+i[0] == 0 && +i[1] == 0 && +i[2] !== 0) {
      return this.units[+i[2]];
    } else if (+i[0] == 0 && +i[1] !== 0) {
      return this.calculateTens(i.slice(1, i.length));
    } else if (+i[0] !== 0 && +i[1] == 0 && +i[2] == 0) {
      return [this.hundreds[+i[0]] + ' '];
    } else if (+i[0] !== 0 && +i[1] == 0 && +i[2] !== 0) {
      return [this.hundreds[+i[0]] + ' ' + 'و' + this.units[+i[2]] + ' '];
    } else if (+i[0] !== 0 && +i[1] !== 0) {
      return [
        this.hundreds[+i[0]] + 'و',
        this.calculateTens(i.slice(1, i.length)),
      ];
    }
  }

  flattenArray(arr: any[]): any[] {
    const flattened: any[] = [];
    arr.forEach((item) => {
      if (Array.isArray(item)) {
        flattened.push(...this.flattenArray(item));
      } else {
        if (item == '$#' || item == '' || item == ' ' || item == undefined) {
        } else {
          flattened.push(item);
        }
      }
    });
    return flattened;
  }

  splitArray(arr: Array<string>, chunkSize: number): Array<string[]> {
    let result: Array<string[]> = [];
    result = [[], [], []];
    arr.forEach((item, index) => {
      if (index < 3) {
        result[0].push(item);
      } else if (index >= 3 || index < 6) {
        result[1].push(item);
      } else if (index >= 6 || index < 9) {
        result[2].push(item);
      }
    });
    return result;
  }
}
