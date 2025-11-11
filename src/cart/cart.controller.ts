import { Controller, Get, Post, Delete, Body, Param, Patch } from '@nestjs/common';
import { CartService } from './cart.service';

@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Get()
  getCart() {
    return this.cartService.getCart();
  }

  @Post()
  addToCart(@Body() body: { productId: number; quantity: number }) {
    return this.cartService.addToCart(body.productId, body.quantity);
  }

  @Patch(':id')
  updateQuantity(@Param('id') id: string, @Body() body: { quantity: number }) {
    return this.cartService.updateQuantity(+id, body.quantity);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.cartService.removeFromCart(+id);
  }
}
