import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { SummarypipePipe } from './pipes/summarypipe.pipe';
import { SummarywordPipe } from './pipes/summaryword.pipe';

@NgModule({
  declarations: [
    AppComponent,
    SummarypipePipe,
    SummarywordPipe
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { 
 
}
