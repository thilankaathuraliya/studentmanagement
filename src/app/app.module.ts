import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { StudentListComponentComponent } from './components/student-list-component/student-list-component.component';
import { StudentCreateComponentComponent } from './components/student-create-component/student-create-component.component';

@NgModule({
  declarations: [
    AppComponent,
    StudentListComponentComponent,
    StudentCreateComponentComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule 
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
