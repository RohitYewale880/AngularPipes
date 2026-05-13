import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title :string = 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Iste non quisquam placeat optio at ab vitae facilis harum maiores, dolorum nesciunt, doloribus tempore quas ratione animi eaque odit totam. Magnam! Lorem ipsum dolor, sit amet consectetur adipisicing elit. Vero cum optio voluptas explicabo commodi, voluptate libero expedita aut iure cumque placeat dicta non id nesciunt voluptates obcaecati eaque perspiciatis nam!'
  number : number = 123412345
  rating : number = 4.464646
  date = new Date(2025,1,25)
}
