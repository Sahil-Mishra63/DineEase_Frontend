import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AdminPanelComponent } from './pages/admin/admin-panel/admin-panel.component';
import { MenuManagementComponent } from './pages/admin/menu-management/menu-management.component';
import { OrderManagementComponent } from './pages/admin/order-management/order-management.component';
import { AnalyticsComponent } from './pages/admin/analytics/analytics.component';
import { LandingComponent } from './pages/landing/landing.component';
import { LogoComponent } from './logo/logo.component';
import { CustomerPanelComponent } from './pages/customer/customer-panel/customer-panel.component';
import { OrderFoodComponent } from './pages/customer/order-food/order-food.component';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { PaymentPageComponent } from './pages/customer/payment-page/payment-page.component';
import { CartPageComponent } from './pages/customer/cart-page/cart-page.component'; // Import HttpClientModule for API calls
import { provideHttpClient, withFetch } from '@angular/common/http';

@NgModule({
  declarations: [
    AppComponent,
    AdminPanelComponent,
    MenuManagementComponent,
    OrderManagementComponent,
    AnalyticsComponent,
    LandingComponent,
    LogoComponent,
    CustomerPanelComponent,
    OrderFoodComponent,
    PaymentPageComponent,
    CartPageComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule
  ],
  providers: [
    provideClientHydration()
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
