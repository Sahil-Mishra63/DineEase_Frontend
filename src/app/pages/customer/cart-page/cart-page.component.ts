import { Component, OnInit } from '@angular/core';
import { CartService } from '../../../services/cart.service';


@Component({
  selector: 'app-cart-page',
  templateUrl: './cart-page.component.html',
  styleUrls: ['./cart-page.component.scss'] // ✅ fix: should be styleUrls not styleUrl
})
export class CartPageComponent implements OnInit {

  cartItems: any[] = [];

  showPopup = false;

  constructor(private cart: CartService){}

  // ngOnInit(){
  //   this.cartItems = this.cart.getCartItems();
  // }
  ngOnInit() {
  this.cart.cartItems$.subscribe(items => {
    this.cartItems = items;
  });
}

  increase(item: any) {
    this.cart.updateQuantity(item._id, 1);
  }

  decrease(item: any) {
    this.cart.updateQuantity(item._id, -1);
  }

  remove(item: any) {
    this.cart.removeItem(item._id);
    // delete this.cart.removeItem(item._id);

  }

  getTotal() {
    return this.cart.getTotal();
  }

  // cartData: CartData = {
  //   'truffle-pasta': {
  //     name: 'Truffle Pasta',
  //     description: 'Fresh pasta with black truffle and parmesan',
  //     price: 28.99,
  //     quantity: 1,
  //     emoji: '🍝'
  //   },
  //   'wagyu-steak': {
  //     name: 'Wagyu Steak',
  //     description: 'Premium A5 Wagyu with seasonal vegetables',
  //     price: 85.00,
  //     quantity: 1,
  //     emoji: '🥩'
  //   },
  //   'chocolate-souffle': {
  //     name: 'Chocolate Soufflé',
  //     description: 'Dark chocolate soufflé with vanilla ice cream',
  //     price: 16.50,
  //     quantity: 2,
  //     emoji: '🍫'
  //   }
  // };

  // serviceCharge: number = 5.00;
  // taxRate: number = 0.08;

  // subtotal: number = 0;
  // tax: number = 0;
  // total: number = 0;

  // ngOnInit(): void {
  //   this.updateSummary();
  // }

  // get cartItems() {
  //   return Object.entries(this.cartData);
  // }

  // updateQuantity(itemId: string, newQuantity: number): void {
  //   if (newQuantity <= 0) {
  //     this.removeItem(itemId);
  //     return;
  //   }
  //   this.cartData[itemId].quantity = newQuantity;
  //   this.updateSummary();
    
  // }

  // removeItem(itemId: string): void {
  //   delete this.cartData[itemId];
  //   this.updateSummary();
  // }

  // updateSummary(): void {
  //   this.subtotal = Object.values(this.cartData)
  //     .reduce((sum, item) => sum + (item.price * item.quantity), 0);
  //   this.tax = this.subtotal * this.taxRate;
  //   this.total = this.subtotal + this.serviceCharge + this.tax;
  // }

  proceedToCheckout(): void {
    // alert(`Order confirmed! Total: $${this.total.toFixed(2)}`);
    // this.cartData = {}; // clear cart
    // this.updateSummary();
  }
}