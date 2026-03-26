import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { catchError, finalize, Observable, tap, throwError } from 'rxjs';
import { Course } from '../models/course.model';

@Injectable({
  providedIn: 'root', // singleton: one instance shared across whole app
})
export class CourseService {
  
  // base URL pointing to SB backend
  private readonly API_URL = 'http://localhost:8080/api/courses';

  // inject HttpClient
  private readonly http = inject(HttpClient);

  // writable signals
  readonly courses = signal<Course[]>([]);
  readonly isLoading = signal(false);
  readonly error = signal<string | null>(null);

  // computed signals
  readonly total = computed(() => this.courses().length);

  private startRequest(): void {
    this.isLoading.set(true);
    this.error.set(null);
  }

  private toErrorMessage(err: HttpErrorResponse): string {
    if (typeof err.error === 'string' && err.error.trim()) return err.error;
    if (err.error?.message) return err.error.message;
    return `Error ${err.status}: ${err.message}`;
  }

  private handleHttpError = (err: HttpErrorResponse) => {
    this.error.set(this.toErrorMessage(err));
    return throwError(() => err);
  };

  // GET /api/courses
  // fetches full list of courses
  // maps to: CourseApiController.displayAllCourses()
  // returns string message on error; course array on successful retrieval
  getAllCourses(): Observable<Course[]> {
    this.startRequest();
    return this.http.get<Course[]>(this.API_URL).pipe(
      tap((data: Course[]) => this.courses.set(data)),
      catchError(this.handleHttpError),
      finalize(() => this.isLoading.set(false))
    );
  }

  // GET /api/courses/active
  // fetches list of active courses
  // maps to: CourseApiController.displayActiveCourses()
  // returns string message on error; course array on successful retrieval
  getActiveCourses(): Observable<Course[]> {
    this.startRequest();
    return this.http.get<Course[]>(`${this.API_URL}/active`).pipe(
      tap((data: Course[]) => this.courses.set(data)),
      catchError(this.handleHttpError),
      finalize(() => this.isLoading.set(false))
    );
  }

  // GET /api/courses/inactive
  // fetches list of inactive courses
  // maps to: CourseApiController.displayInactiveCourses()
  // returns string message on error; course array on successful retrieval
  getInactiveCourses(): Observable<Course[]> {
    this.startRequest();
    return this.http.get<Course[]>(`${this.API_URL}/inactive`).pipe(
      tap((data: Course[]) => this.courses.set(data)),
      catchError(this.handleHttpError),
      finalize(() => this.isLoading.set(false))
    );
  }

  // GET /api/courses/id
  // fetches a course by id
  // maps to: CourseApiController.getCourseById()
  // returns string message on error; course on successful retrieval
  getCourseById(id: number): Observable<Course> {
    this.startRequest();
    return this.http.get<Course>(`${this.API_URL}/${id}`).pipe(
      catchError(this.handleHttpError),
      finalize(() => this.isLoading.set(false))
    );
  }

  // POST /api/courses/add
  // adds a course to list
  // backend sends back status 201 with saved course
  // maps to: CourseApiController.addCourse()
  // returns string message on error; course on successful save
  addCourse(course: Course): Observable<Course> {
    this.startRequest();
    return this.http.post<Course>(`${this.API_URL}/add`, course).pipe(
      catchError(this.handleHttpError),
      finalize(() => this.isLoading.set(false))
    );
  }

  // PUT /api/courses/update/id
  // updates a course by id
  // backend sends back status 200 with saved course
  // maps to: CourseApiController.updateCourse()
  // returns string message on error; course on successful save
  updateCourse(course: Course): Observable<Course> {
    this.startRequest();
    return this.http.put<Course>(`${this.API_URL}/update`, course).pipe(
      catchError(this.handleHttpError),
      finalize(() => this.isLoading.set(false))
    );
  }

  // DELETE /api/courses/delete/id
  // deletes a course by id
  // backend sends back status 204 with no content if successful
  // sends back error msg on fail
  // maps to: CourseApiController.deleteCourseById()
  deleteCourseById(id: number): Observable<void> {
    this.startRequest();
    return this.http.delete<void>(`${this.API_URL}/delete/${id}`).pipe(
      catchError(this.handleHttpError),
      finalize(() => this.isLoading.set(false))
    );
  }

}
