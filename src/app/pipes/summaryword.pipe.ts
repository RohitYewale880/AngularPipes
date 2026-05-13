import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'summaryword'
})
export class SummarywordPipe implements PipeTransform {

  transform(val : string, num :number = 5) :string{
    let str = val.split(' ').slice(0, num).join(' ')
    return str
  }

}
