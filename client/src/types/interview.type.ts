export interface Interview { 
    role:string,
    type: "Technical" | "Behavioral" | "HR" | "Mixed",
    difficulty: "Beginner" | "Intermediate" | "Advanced",
    duration: "10 min",
    jobDescription?:string
}