interface UserBaseI {
  name: string
  phone: number
  email: string
  password_hash: string
  role: "buyer" | "driver" | "restaurant_owner"

}


export interface UserI extends UserBaseI {
  id: number
}

export interface UserReqI extends UserBaseI {}
export interface UserResI extends UserBaseI {}
