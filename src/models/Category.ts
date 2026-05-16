import { Table, Column, Model, DataType, HasMany } from 'sequelize-typescript';
import { Product } from './Product';

@Table({
  tableName: 'Categories',
  timestamps: true,
})
export class Category extends Model {
  @Column({
    type: DataType.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  })
  declare id: number;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  declare name: string;

  @HasMany(() => Product)
  declare products: Product[];
}
