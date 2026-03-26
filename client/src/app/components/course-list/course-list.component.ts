import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { Course } from '../../models/course.model';
import { CourseService } from '../../services/course.service';
import { HttpErrorResponse } from '@angular/common/http';
@Component({
  selector: 'app-course-list',
  standalone: false,
  templateUrl: './course-list.component.html',
})
export class CourseListComponent implements OnInit {

  // inject course service
  readonly cSvc = inject(CourseService);

  // searchTerm is writable signal
  // template writes to it with Event Binding
  // (input)="searchTerm.set($event.target.value)"
  // and reads it: {{ searchTerm() }}
  readonly searchTerm = signal('');

  // lifecycle hook: called once after component is initialised
  // trigger initial data load
  ngOnInit(): void {
    this.cSvc.getAllCourses().subscribe();
  }

  // filtered() recomputes automatically whenever searchTerm()
  // or course list changes - no manual subscriptions needed
  readonly filtered = computed(() => {
    const term = this.searchTerm().toLowerCase().trim();
    if (!term) return this.cSvc.courses();
    return this.cSvc.courses()
      .filter((c: Course) => 
        c.courseName.toLowerCase().includes(term) ||
        c.courseDesc?.toLowerCase().includes(term) ||
        c.companyName.toLowerCase().includes(term) ||
        c.instructor.toLowerCase().includes(term) ||
        c.leadContact.includes(term) ||
        c.courseId?.toString().includes(term) ||
        c.courseFees.toString().includes(term) ||
        new Date(c.createdOn!).toLocaleDateString().includes(term) ||
        new Date(c.launchYear).toLocaleDateString().includes(term) ||
        new Date(c.startDate).toLocaleDateString().includes(term)
      )
  })

  // track by id keeps DOM stable when array is updated
  trackById(_i: number, c: Course): number { return c.courseId!; }

  // helper used in template: (input)="searchTerm.set(getVal($event))"
  getVal(event: Event): string {
    return (event.target as HTMLInputElement).value;
  }

}
