import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class CartService {
  constructor(private prisma: PrismaService) {}

  async getCart() {
    const cart = await this.prisma.cartItem.findMany({
      include: { product: true },
    });
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0,
    );
    return { items: cart, totalCount, totalPrice };
  }

  async addToCart(productId: number, quantity: number) {
    const existing = await this.prisma.cartItem.findFirst({
      where: { productId },
    });
    if (existing) {
      return this.prisma.cartItem.update({
        where: { id: existing.id },
        data: { quantity: existing.quantity + quantity },
      });
    } else {
      return this.prisma.cartItem.create({ data: { productId, quantity } });
    }
  }

  async updateQuantity(productId: number, quantity: number) {
    const item = await this.prisma.cartItem.findFirst({ where: { productId } });
    if (item) {
      item.quantity += quantity;
      if (item.quantity <= 0) {
        this.removeFromCart(productId);
      }
    }
    return this.getCart();
  }

  async removeFromCart(id: number) {
    return this.prisma.cartItem.delete({ where: { id } });
  }
}
