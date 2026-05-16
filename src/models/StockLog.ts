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
  declare productId: number;

  @BelongsTo(() => Product)
  declare product: Product;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  declare previousStock: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  declare newStock: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  declare quantityReduced: number;
}
