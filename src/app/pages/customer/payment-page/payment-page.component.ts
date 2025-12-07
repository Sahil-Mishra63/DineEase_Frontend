import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../../../services/cart.service';
import { OrderService } from '../../../services/order.service';

@Component({
  selector: 'app-payment-page',
  templateUrl: './payment-page.component.html',
  styleUrl: './payment-page.component.scss'
})
export class PaymentPageComponent {

  showPopup = false;
  message: string = '';
  selectedOrderType: string = '';
  selectedPaymentMethod: string = '';
  totalAmount: number = 0;
  

  constructor(private router: Router, private cart: CartService, private orderService: OrderService) {}

  ngOnInit(){
    this.totalAmount = this.cart.getTotal();
  }

  selectOrderType(type:string){
    this.selectedOrderType = type;
    this.checkIfReady();
  }

  selectPaymentMethod(method:string){
    this.selectedPaymentMethod = method;
    this.checkIfReady();
  }

  checkIfReady(){
    const placeBtn = document.getElementById('placeOrderBtn') as HTMLButtonElement;
    if(this.selectedOrderType && this.selectedPaymentMethod){
      placeBtn.disabled = false;
    }
  }

  triggerPopup(msg: string, redirect: boolean = false) {
    this.message = msg;
    this.showPopup = true;

    // Hide popup after 3 seconds
    setTimeout(() => {
      this.showPopup = false;
      if (redirect) this.router.navigate(['/order-food']);
    }, 3000);
  }

  placeOrder() {
  const cartItems = this.cart.getCartItems().value; // get items from cart
  const customer = JSON.parse(localStorage.getItem('customer') || '{}'); // store customer info if available

  const orderData = {
    customerName: `${customer.firstName || 'Guest'} ${customer.lastName || ''}`.trim(),
    phoneNumber: customer.phoneNumber || '',
    items: cartItems.map((item: any) => ({
      name: item.name,
      price: item.price,
      quantity: item.quantity
    })),
    totalAmount: this.totalAmount,
    orderType: this.selectedOrderType as "Dine In" | "Take Away",
    paymentMethod: this.selectedPaymentMethod as "UPI" | "Cash",
    paymentStatus: (this.selectedPaymentMethod === 'Cash' ? 'Pending' : 'Paid') as 'Pending' | 'Paid'
  };

  if (this.selectedPaymentMethod === 'UPI') {
    this.openUPIPayment(orderData);
  } else if (this.selectedPaymentMethod === 'Cash') {
    this.orderService.createOrder(orderData).subscribe({
      next: (res) => {
        this.triggerPopup('Order placed! Pay cash at counter.', true);
        this.cart.clearCart();
      },
      error: (err) => console.error('Error placing order:', err)
    });

    console.log("customer ", customer);
  }
}

openUPIPayment(orderData: any) {
  const UPILink = `upi://pay?pa=merchant@upi&pn=PixelRoot%20DineEase&am=${this.totalAmount}&cu=INR&tn=DineEase%20Order`;
  window.location.href = UPILink;

  setTimeout(() => {
    if (confirm('Once payment is done, click OK to confirm your order.')) {
      orderData.paymentStatus = 'Paid' as 'Paid';
      this.orderService.createOrder(orderData).subscribe({
        next: () => {
          this.triggerPopup('Payment received! Your order is being prepared...', true);
          this.cart.clearCart();
        },
        error: (err) => console.error('Error confirming payment:', err)
      });
    }
  }, 3000);
}


}
