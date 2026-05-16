import { Table, Column, Model, DataType, ForeignKey, BelongsTo } from 'sequelize-typescript';
import { Product } from './Product';

@Table({
  tableName: 'StockLogs',
  timestamps: true,
  updatedAt: false, // We only care about when it was created
})
export class StockLog extends Model {
  @Column({
    type: DataType.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  })
  declare id: number;

  @ForeignKey(() => Product)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  productId!: number;

  @BelongsTo(() => Product)
  product!: Product;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  previousStock!: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  newStock!: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  quantityReduced!: number;
}
