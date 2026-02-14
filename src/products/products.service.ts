import { Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Product } from './entities/product.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product) private readonly productRepo:Repository<Product>
  ){}

  async create(createProductDto: CreateProductDto) {
    let insertProduct = this.productRepo.create(createProductDto)
    await this.productRepo.save(insertProduct)
    return {message:`Product successfully created`,status:201}
  }

  findAll() {
    return this.productRepo.find();
  }

  findOne(id: number) {
    return this.productRepo.findBy({id});
  }

  update(id: number, updateProductDto: UpdateProductDto) {
    return this.productRepo.update({id},updateProductDto);
  }

  remove(id: number) {
    return this.productRepo.delete({id})
  }
}
