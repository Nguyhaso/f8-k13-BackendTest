interface MenuItemBaseI {
  restaurant_id: number
  name: string
  description: string
  price: number
  image_url: string

}


export interface MenuItemI extends MenuItemBaseI {
  id: number
}

export interface MenuItemReqI extends MenuItemBaseI {}
export interface MenuItemResI extends MenuItemBaseI {}
