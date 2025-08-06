import {
  users,
  products,
  customers,
  orders,
  orderItems,
  cartItems,
  type User,
  type UpsertUser,
  type Product,
  type InsertProduct,
  type Customer,
  type InsertCustomer,
  type Order,
  type InsertOrder,
  type OrderItem,
  type InsertOrderItem,
  type CartItem,
  type InsertCartItem,
  type OrderWithItems,
  type CartItemWithProduct,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, asc, and, like, or, count, sql } from "drizzle-orm";

// Interface for storage operations
export interface IStorage {
  // User operations (mandatory for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Product operations
  getProducts(filters?: {
    type?: string;
    region?: string;
    minPrice?: number;
    maxPrice?: number;
    search?: string;
    inStock?: boolean;
  }): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product>;
  deleteProduct(id: string): Promise<void>;
  
  // Customer operations
  getCustomers(filters?: {
    type?: string;
    status?: string;
    region?: string;
    search?: string;
  }): Promise<Customer[]>;
  getCustomer(id: string): Promise<Customer | undefined>;
  createCustomer(customer: InsertCustomer): Promise<Customer>;
  updateCustomer(id: string, customer: Partial<InsertCustomer>): Promise<Customer>;
  deleteCustomer(id: string): Promise<void>;
  
  // Order operations
  getOrders(filters?: {
    status?: string;
    customerId?: string;
    startDate?: Date;
    endDate?: Date;
    search?: string;
  }): Promise<OrderWithItems[]>;
  getOrder(id: string): Promise<OrderWithItems | undefined>;
  createOrder(order: InsertOrder, items: InsertOrderItem[]): Promise<OrderWithItems>;
  updateOrderStatus(id: string, status: string): Promise<Order>;
  
  // Cart operations
  getCartItems(userId: string): Promise<CartItemWithProduct[]>;
  addToCart(item: InsertCartItem): Promise<CartItem>;
  updateCartItem(id: string, quantity: number): Promise<CartItem>;
  removeFromCart(id: string): Promise<void>;
  clearCart(userId: string): Promise<void>;
  
  // Dashboard operations
  getDashboardMetrics(userId: string): Promise<{
    monthlySales: number;
    pendingOrders: number;
    activeClients: number;
    stockItems: number;
  }>;
  
  getTopProducts(limit?: number): Promise<Product[]>;
  getRecentOrders(limit?: number): Promise<OrderWithItems[]>;
  getSalesData(months: number): Promise<{ month: string; sales: number }[]>;
}

export class DatabaseStorage implements IStorage {
  // User operations (mandatory for Replit Auth)
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Product operations
  async getProducts(filters?: {
    type?: string;
    region?: string;
    minPrice?: number;
    maxPrice?: number;
    search?: string;
    inStock?: boolean;
  }): Promise<Product[]> {
    const conditions = [eq(products.isActive, true)];
    
    if (filters?.type) {
      conditions.push(eq(products.type, filters.type));
    }
    
    if (filters?.region) {
      conditions.push(eq(products.region, filters.region));
    }
    
    if (filters?.minPrice) {
      conditions.push(sql`${products.price} >= ${filters.minPrice}`);
    }
    
    if (filters?.maxPrice) {
      conditions.push(sql`${products.price} <= ${filters.maxPrice}`);
    }
    
    if (filters?.search) {
      conditions.push(
        or(
          like(products.name, `%${filters.search}%`),
          like(products.description, `%${filters.search}%`),
          like(products.region, `%${filters.search}%`)
        )
      );
    }
    
    if (filters?.inStock) {
      conditions.push(sql`${products.stockQuantity} > 0`);
    }
    
    return await db
      .select()
      .from(products)
      .where(and(...conditions))
      .orderBy(asc(products.name));
  }

  async getProduct(id: string): Promise<Product | undefined> {
    const [product] = await db.select().from(products).where(eq(products.id, id));
    return product;
  }

  async createProduct(product: InsertProduct): Promise<Product> {
    const [newProduct] = await db.insert(products).values(product).returning();
    return newProduct;
  }

  async updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product> {
    const [updatedProduct] = await db
      .update(products)
      .set({ ...product, updatedAt: new Date() })
      .where(eq(products.id, id))
      .returning();
    return updatedProduct;
  }

  async deleteProduct(id: string): Promise<void> {
    await db.update(products).set({ isActive: false }).where(eq(products.id, id));
  }

  // Customer operations
  async getCustomers(filters?: {
    type?: string;
    status?: string;
    region?: string;
    search?: string;
  }): Promise<Customer[]> {
    const conditions = [];
    
    if (filters?.type) {
      conditions.push(eq(customers.type, filters.type));
    }
    
    if (filters?.status === "active") {
      conditions.push(eq(customers.isActive, true));
    } else if (filters?.status === "inactive") {
      conditions.push(eq(customers.isActive, false));
    }
    
    if (filters?.region) {
      conditions.push(eq(customers.state, filters.region));
    }
    
    if (filters?.search) {
      conditions.push(
        or(
          like(customers.name, `%${filters.search}%`),
          like(customers.email, `%${filters.search}%`),
          like(customers.contactPerson, `%${filters.search}%`)
        )
      );
    }
    
    return await db
      .select()
      .from(customers)
      .where(conditions.length > 0 ? and(...conditions) : undefined)
      .orderBy(asc(customers.name));
  }

  async getCustomer(id: string): Promise<Customer | undefined> {
    const [customer] = await db.select().from(customers).where(eq(customers.id, id));
    return customer;
  }

  async createCustomer(customer: InsertCustomer): Promise<Customer> {
    const [newCustomer] = await db.insert(customers).values(customer).returning();
    return newCustomer;
  }

  async updateCustomer(id: string, customer: Partial<InsertCustomer>): Promise<Customer> {
    const [updatedCustomer] = await db
      .update(customers)
      .set({ ...customer, updatedAt: new Date() })
      .where(eq(customers.id, id))
      .returning();
    return updatedCustomer;
  }

  async deleteCustomer(id: string): Promise<void> {
    await db.update(customers).set({ isActive: false }).where(eq(customers.id, id));
  }

  // Order operations
  async getOrders(filters?: {
    status?: string;
    customerId?: string;
    startDate?: Date;
    endDate?: Date;
    search?: string;
  }): Promise<OrderWithItems[]> {
    const conditions = [];
    
    if (filters?.status) {
      conditions.push(eq(orders.status, filters.status));
    }
    
    if (filters?.customerId) {
      conditions.push(eq(orders.customerId, filters.customerId));
    }
    
    if (filters?.startDate) {
      conditions.push(sql`${orders.orderDate} >= ${filters.startDate}`);
    }
    
    if (filters?.endDate) {
      conditions.push(sql`${orders.orderDate} <= ${filters.endDate}`);
    }
    
    if (filters?.search) {
      conditions.push(
        or(
          like(orders.orderNumber, `%${filters.search}%`),
          like(customers.name, `%${filters.search}%`)
        )
      );
    }
    
    const whereCondition = conditions.length > 0 ? and(...conditions) : undefined;
    
    const results = await db
      .select()
      .from(orders)
      .leftJoin(customers, eq(orders.customerId, customers.id))
      .leftJoin(orderItems, eq(orders.id, orderItems.orderId))
      .leftJoin(products, eq(orderItems.productId, products.id))
      .where(whereCondition)
      .orderBy(desc(orders.orderDate));
    
    // Group results by order
    const ordersMap = new Map<string, OrderWithItems>();
    
    for (const row of results) {
      const order = row.orders;
      const customer = row.customers;
      const orderItem = row.order_items;
      const product = row.products;
      
      if (!ordersMap.has(order.id)) {
        ordersMap.set(order.id, {
          ...order,
          customer: customer!,
          items: [],
        });
      }
      
      if (orderItem && product) {
        ordersMap.get(order.id)!.items.push({
          ...orderItem,
          product,
        });
      }
    }
    
    return Array.from(ordersMap.values());
  }

  async getOrder(id: string): Promise<OrderWithItems | undefined> {
    const results = await db
      .select()
      .from(orders)
      .leftJoin(customers, eq(orders.customerId, customers.id))
      .leftJoin(orderItems, eq(orders.id, orderItems.orderId))
      .leftJoin(products, eq(orderItems.productId, products.id))
      .where(eq(orders.id, id));
    
    if (results.length === 0) return undefined;
    
    const order = results[0].orders;
    const customer = results[0].customers;
    
    const items = results
      .filter(row => row.order_items && row.products)
      .map(row => ({
        ...row.order_items!,
        product: row.products!,
      }));
    
    return {
      ...order,
      customer: customer!,
      items,
    };
  }

  async createOrder(order: InsertOrder, items: InsertOrderItem[]): Promise<OrderWithItems> {
    return await db.transaction(async (tx) => {
      const [newOrder] = await tx.insert(orders).values(order).returning();
      
      const orderItemsWithOrderId = items.map(item => ({
        ...item,
        orderId: newOrder.id,
      }));
      
      await tx.insert(orderItems).values(orderItemsWithOrderId);
      
      // Update product stock
      for (const item of items) {
        await tx
          .update(products)
          .set({
            stockQuantity: sql`${products.stockQuantity} - ${item.quantity}`,
          })
          .where(eq(products.id, item.productId));
      }
      
      // Get the complete order with items
      const orderWithItems = await this.getOrder(newOrder.id);
      return orderWithItems!;
    });
  }

  async updateOrderStatus(id: string, status: string): Promise<Order> {
    const [updatedOrder] = await db
      .update(orders)
      .set({ status, updatedAt: new Date() })
      .where(eq(orders.id, id))
      .returning();
    return updatedOrder;
  }

  // Cart operations
  async getCartItems(userId: string): Promise<CartItemWithProduct[]> {
    const results = await db
      .select()
      .from(cartItems)
      .leftJoin(products, eq(cartItems.productId, products.id))
      .where(eq(cartItems.userId, userId));
    
    return results.map(row => ({
      ...row.cart_items,
      product: row.products!,
    }));
  }

  async addToCart(item: InsertCartItem): Promise<CartItem> {
    // Check if item already exists in cart
    const [existingItem] = await db
      .select()
      .from(cartItems)
      .where(
        and(
          eq(cartItems.userId, item.userId),
          eq(cartItems.productId, item.productId)
        )
      );
    
    if (existingItem) {
      // Update quantity
      const [updatedItem] = await db
        .update(cartItems)
        .set({
          quantity: existingItem.quantity + item.quantity,
          updatedAt: new Date(),
        })
        .where(eq(cartItems.id, existingItem.id))
        .returning();
      return updatedItem;
    } else {
      // Add new item
      const [newItem] = await db.insert(cartItems).values(item).returning();
      return newItem;
    }
  }

  async updateCartItem(id: string, quantity: number): Promise<CartItem> {
    const [updatedItem] = await db
      .update(cartItems)
      .set({ quantity, updatedAt: new Date() })
      .where(eq(cartItems.id, id))
      .returning();
    return updatedItem;
  }

  async removeFromCart(id: string): Promise<void> {
    await db.delete(cartItems).where(eq(cartItems.id, id));
  }

  async clearCart(userId: string): Promise<void> {
    await db.delete(cartItems).where(eq(cartItems.userId, userId));
  }

  // Dashboard operations
  async getDashboardMetrics(userId: string): Promise<{
    monthlySales: number;
    pendingOrders: number;
    activeClients: number;
    stockItems: number;
  }> {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    
    // Monthly sales
    const [salesResult] = await db
      .select({
        total: sql<number>`COALESCE(SUM(${orders.totalAmount}), 0)`,
      })
      .from(orders)
      .where(
        and(
          sql`${orders.orderDate} >= ${startOfMonth}`,
          sql`${orders.orderDate} < ${now}`
        )
      );
    
    // Pending orders
    const [pendingResult] = await db
      .select({
        count: count(),
      })
      .from(orders)
      .where(eq(orders.status, "pending"));
    
    // Active clients
    const [clientsResult] = await db
      .select({
        count: count(),
      })
      .from(customers)
      .where(eq(customers.isActive, true));
    
    // Stock items
    const [stockResult] = await db
      .select({
        count: count(),
      })
      .from(products)
      .where(
        and(
          eq(products.isActive, true),
          sql`${products.stockQuantity} > 0`
        )
      );
    
    return {
      monthlySales: Number(salesResult.total) || 0,
      pendingOrders: pendingResult.count,
      activeClients: clientsResult.count,
      stockItems: stockResult.count,
    };
  }

  async getTopProducts(limit = 5): Promise<Product[]> {
    const results = await db
      .select({
        product: products,
        totalSold: sql<number>`SUM(${orderItems.quantity})`,
      })
      .from(products)
      .leftJoin(orderItems, eq(products.id, orderItems.productId))
      .where(eq(products.isActive, true))
      .groupBy(products.id)
      .orderBy(desc(sql`SUM(${orderItems.quantity})`))
      .limit(limit);
    
    return results.map(row => row.product);
  }

  async getRecentOrders(limit = 10): Promise<OrderWithItems[]> {
    return await this.getOrders({});
  }

  async getSalesData(months: number): Promise<{ month: string; sales: number }[]> {
    const endDate = new Date();
    const startDate = new Date();
    startDate.setMonth(startDate.getMonth() - months);
    
    const results = await db
      .select({
        month: sql<string>`TO_CHAR(${orders.orderDate}, 'YYYY-MM')`,
        sales: sql<number>`COALESCE(SUM(${orders.totalAmount}), 0)`,
      })
      .from(orders)
      .where(
        and(
          sql`${orders.orderDate} >= ${startDate}`,
          sql`${orders.orderDate} <= ${endDate}`
        )
      )
      .groupBy(sql`TO_CHAR(${orders.orderDate}, 'YYYY-MM')`)
      .orderBy(sql`TO_CHAR(${orders.orderDate}, 'YYYY-MM')`);
    
    return results.map(row => ({
      month: row.month,
      sales: Number(row.sales) || 0,
    }));
  }
}

export const storage = new DatabaseStorage();
