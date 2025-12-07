import { Component, OnInit } from '@angular/core';
import { MenuService, MenuItem } from '../../../services/menu.service';

@Component({
  selector: 'app-menu-management',
  templateUrl: './menu-management.component.html',
  styleUrls: ['./menu-management.component.scss']
})
export class MenuManagementComponent implements OnInit {

  // Data
  menuItems: MenuItem[] = [];
  filteredItems: MenuItem[] = [];

  // UI states
  isAdminView = true;
  isModalOpen = false;
  modalTitle = 'Add New Menu Item';
  currentItem: Partial<MenuItem & { imageFile?: File }> = {}; // 👈 fixed type
  editingItemId: string | null = null;
  isLoading = false;

  // Filters
  searchTerm = '';
  categoryFilter = 'All';
  availabilityFilter = 'All';

  // Stats
  totalItems = 0;
  availableItems = 0;
  featuredItems = 0;

  // Customer view
  customerFilteredItems: MenuItem[] = [];
  customerCategories: string[] = [];
  customerDisplayedCategories: string[] = [];
  customerSelectedCategory = 'All';

  // Notification
  notification = {
    show: false,
    message: '',
    type: '' as 'success' | 'error' | ''
  };

  // Default image (used when image fails)
  defaultImage = 'images/puri.jpg';

  constructor(private menuService: MenuService) {}

  ngOnInit(): void {
    this.loadMenu();
  }

  // --- MAIN LOADERS ---
  loadMenu(): void {
  this.menuService.getMenu().subscribe(items => {
    // Map the backend fields (_id, available, imageUrl) to frontend-friendly names
    this.menuItems = items.map(item => ({
      ...item,
      id: item._id ?? '',  // for (click)="editItem(item.id)" etc.
      availability: item.availability === true, 
      image: item.image
        ? `http://localhost:3000${item.image}`
        : (item as any).imageUrl || this.defaultImage // safe image fallback
    }));

    this.filterItems();
    this.updateStats();

    // For customer side display
    this.customerFilteredItems = [...this.menuItems];
    this.customerCategories = [...new Set(this.menuItems.map(i => i.category))];
    this.customerDisplayedCategories = [...this.customerCategories];
  });
}


  filterItems(): void {
    this.filteredItems = this.menuItems.filter(item => {
      const matchesSearch =
        item.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        item.category.toLowerCase().includes(this.searchTerm.toLowerCase());

      const matchesCategory = this.categoryFilter === 'All' || item.category === this.categoryFilter;

      const matchesAvailability =
        this.availabilityFilter === 'All' ||
        (this.availabilityFilter === 'Available' && item.available) ||
        (this.availabilityFilter === 'Unavailable' && !item.available);

      return matchesSearch && matchesCategory && matchesAvailability;
    });
  }

  updateStats(): void {
    this.totalItems = this.menuItems.length;
    this.availableItems = this.menuItems.filter(i => i.available).length;
    this.featuredItems = this.menuItems.filter(i => i.featured).length;
  }

  // --- ADMIN ACTIONS ---
  openAddModal(): void {
    this.editingItemId = null;
    this.modalTitle = 'Add New Menu Item';
    this.currentItem = { available: true, featured: false };
    this.isModalOpen = true;
  }

  editItem(id: string): void {
    const item = this.menuItems.find(i => i._id === id);
    if (!item) return;
    this.editingItemId = id;
    this.modalTitle = 'Edit Menu Item';
    this.currentItem = { ...item };
    this.isModalOpen = true;
  }

  deleteItem(id: string): void {
    if (confirm('Delete this item?')) {
      this.menuService.deleteMenuItem(id).subscribe(() => {
        this.loadMenu();
        this.showNotification('Deleted successfully!', 'success');
      });
    }
  }

  toggleAvailability(id: string): void {
    const item = this.menuItems.find(i => i._id === id);
    if (!item) return;
    const formData = new FormData();
    formData.append('name', item.name);
    formData.append('description', item.description);
    formData.append('price', item.price.toString());
    formData.append('category', item.category);
    formData.append('prepTime', item.prepTime.toString());
    formData.append('available', (!item.availability).toString());
    formData.append('featured', item.featured.toString());
    this.menuService.updateMenuItem(id, formData).subscribe(() => {
      this.loadMenu();
      this.showNotification('Availability updated!', 'success');
    });
  }

  // --- IMAGE PREVIEW ---
  previewImage(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) {
      this.currentItem.imageFile = file;
      const reader = new FileReader();
      reader.onload = () => {
        this.currentItem.image = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  }

  onImageError(event: Event): void {
    (event.target as HTMLImageElement).src = this.defaultImage;
  }

  // --- MODAL ---
  closeModal(): void {
    this.isModalOpen = false;
    this.currentItem = {};
  }

  handleFormSubmit(): void {
    if (!this.currentItem.name || !this.currentItem.description ||
        this.currentItem.price == null || !this.currentItem.category ||
        this.currentItem.prepTime == null) {
      this.showNotification('Please fill all required fields.', 'error');
      return;
    }

    this.isLoading = true;
    const formData = new FormData();
    formData.append('name', this.currentItem.name as string);
    formData.append('description', this.currentItem.description as string);
    formData.append('price', this.currentItem.price!.toString());
    formData.append('category', this.currentItem.category as string);
    formData.append('prepTime', this.currentItem.prepTime!.toString());
    formData.append('available', this.currentItem.availability ? 'true' : 'false');
    formData.append('featured', (this.currentItem.featured ?? false).toString());
    if (this.currentItem.imageFile) {
      formData.append('image', this.currentItem.imageFile);
    }

    const obs = this.editingItemId
      ? this.menuService.updateMenuItem(this.editingItemId, formData)
      : this.menuService.addMenuItem(formData);

    obs.subscribe(() => {
      this.loadMenu();
      this.closeModal();
      this.isLoading = false;
      this.showNotification(
        this.editingItemId ? 'Updated successfully!' : 'Added successfully!',
        'success'
      );
    });
  }

  // --- CUSTOMER VIEW ---
  showAdminDashboard(): void {
    this.isAdminView = true;
  }

  filterCustomerMenu(category: string): void {
    this.customerSelectedCategory = category;
    if (category === 'All') {
      this.customerFilteredItems = [...this.menuItems];
      this.customerDisplayedCategories = [...this.customerCategories];
    } else {
      this.customerFilteredItems = this.menuItems.filter(i => i.category === category);
      this.customerDisplayedCategories = [category];
    }
  }

  getItemsByCategory(category: string): MenuItem[] {
    return this.customerFilteredItems.filter(i => i.category === category);
  }

  addToCart(id: string): void {
    alert(`Added ${this.menuItems.find(i => i._id === id)?.name} to cart!`);
  }

  // --- NOTIFICATION ---
  showNotification(message: string, type: 'success' | 'error'): void {
    this.notification = { show: true, message, type };
    setTimeout(() => (this.notification.show = false), 3000);
  }
}
