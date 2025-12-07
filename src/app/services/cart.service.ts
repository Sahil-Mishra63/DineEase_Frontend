import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";

@Injectable({
    providedIn: 'root'
})
export class CartService {
    private cartItems = new BehaviorSubject<any[]>([]);
    cartItems$ = this.cartItems.asObservable();

    addToCart(item: any) {
        const current = this.cartItems.value;
        const existing = current.find(i => i._id === item._id);
        if(existing){
            existing.quantity++;
        }
        else{
            current.push({...item, quantity: 1});
        }

        this.cartItems.next([...current]);
    }

    getCartItems(){
        return this.cartItems;
    }

    // updateQuantity(itemId: string, change: number){
    //     const item = this.cartItems.find(i => i._id === itemId);
    //     if(item){
    //         item.quantity += change;
    //         if(item.quantity <= 0){
    //             this.removeItem(itemId);
    //         }
    //     }
    // }

    // removeItem(itemId: string){
    //     this.cartItems = this.cartItems.filter(i => i._id !== itemId);
    //     // this.cartItems.next([...this.updateQuantity]);
    // }

    // clearCart(){
    //     this.cartItems = [];
    // }

    // getTotal(){
    //     return this.cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
    // }

    updateQuantity(itemId: string, change: number) {
    const updated = this.cartItems.value.map(i => {
      if (i._id === itemId) {
        return { ...i, quantity: i.quantity + change };
      }
      return i;
    }).filter(i => i.quantity > 0);

    this.cartItems.next([...updated]); // 👈 emit updated list
  }

  removeItem(itemId: string) {
    const updated = this.cartItems.value.filter(i => i._id !== itemId);
    this.cartItems.next([...updated]); // 👈 instantly updates view
  }

  clearCart() {
    this.cartItems.next([]);
  }

  getTotal() {
    return this.cartItems.value.reduce((sum, i) => sum + i.price * i.quantity, 0);
  }
}