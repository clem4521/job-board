export type PayType = "Hourly" | "Salary";

export interface JobPost {
    Role:string,
    BussinessName:string,
    Description:string,
    PayType: PayType,
    CreateAt:Date,
    LastEditedAt:Date
}
