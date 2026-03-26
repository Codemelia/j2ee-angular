// when sending to server, no need courseId

export interface Course {

    courseId?: number // optional: not sent on create, returned by server
    courseName: string // NotBlank
    instructor: string // NotBlank
    launchYear: number // NotNull
    companyName: string // NotBlank
    leadContact: string // NotBlank
    courseFees: number // NotNull
    courseDesc?: string // optional
    startDate: Date // NotNull
    createdOn?: Date // optional: not sent on create, returned by server
    active?: boolean // defaults to true in DB

}
