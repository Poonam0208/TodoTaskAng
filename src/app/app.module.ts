import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { TodoComponent } from './shared/component/Todo/Todo.component';
import { BooksComponent } from './shared/component/Books/Books.component';


@NgModule({
  declarations: [
    AppComponent,
    TodoComponent,
    BooksComponent,
    
  ],
  imports: [
    BrowserModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
