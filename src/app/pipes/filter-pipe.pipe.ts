import { Pipe, PipeTransform } from '@angular/core';
import { Icri } from '../modals/cricketer';

@Pipe({
  name: 'filterPipe'
})
export class FilterPipePipe implements PipeTransform {

  transform(value: Array<Icri>, searchvalue?: string, searchtype?: string) {
    if (searchvalue && searchtype) {
      let type = searchtype as keyof Icri
      console.log(searchtype)
      console.log(searchvalue)
      let filterarr = value.filter((ele) => String(ele[type]).toLowerCase().includes(searchvalue.toLowerCase()))

      return filterarr
    }
    return value
  }

}
