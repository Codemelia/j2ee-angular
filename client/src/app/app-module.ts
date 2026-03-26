import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { CourseListComponent } from './components/course-list/course-list.component';
import { CourseFormComponent } from './components/course-form/course-form.component';
import { provideHttpClient } from '@angular/common/http';
import { CourseService } from './services/course.service';

@NgModule({
  declarations: [
    App, 
    CourseListComponent, 
    CourseFormComponent
  ],
  imports: [
    BrowserModule, 
    AppRoutingModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(),
    CourseService
  ],
  bootstrap: [App],
})
export class AppModule {}
