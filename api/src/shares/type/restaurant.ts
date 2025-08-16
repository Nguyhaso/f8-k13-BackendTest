interface RestaurantBaseI {
  user_id?: number
  name: string
  address: string
  latitude: number
  longitude: number
  distance_km: number
}


export interface RestaurantI extends RestaurantBaseI {
  id: number
}

export interface RestaurantReqI extends RestaurantBaseI {}
export interface RestaurantResI extends RestaurantBaseI {}
