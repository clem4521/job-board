export interface Name{
    first_name:string
    last_name:string,
}

export interface UserCredentials {
    email:string
    password:string
}

export interface User {
    name:Name
    user_credentials:UserCredentials
}