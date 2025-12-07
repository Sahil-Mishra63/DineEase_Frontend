import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LandingComponent } from './pages/landing/landing.component';
import { AdminPanelComponent } from './pages/admin/admin-panel/admin-panel.component';
import { MenuManagementComponent } from './pages/admin/menu-management/menu-management.component';
import { CustomerPanelComponent } from './pages/customer/customer-panel/customer-panel.component';
import { OrderFoodComponent } from './pages/customer/order-food/order-food.component';
import { PaymentPageComponent } from './pages/customer/payment-page/payment-page.component';
import { CartPageComponent } from './pages/customer/cart-page/cart-page.component';
import { OrderManagementComponent } from './pages/admin/order-management/order-management.component';

const routes: Routes = [
  { path: '', component: LandingComponent },
  { path: 'admin-panel', component: AdminPanelComponent },
  { path: 'menu-management', component: MenuManagementComponent },
  { path: 'customer-panel', component: CustomerPanelComponent },
  { path: 'order-food', component: OrderFoodComponent },
  { path: 'payment', component: PaymentPageComponent },
  { path: 'cart-page', component: CartPageComponent },
  { path: 'order-management', component: OrderManagementComponent },
  { path: '**', redirectTo: '', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
