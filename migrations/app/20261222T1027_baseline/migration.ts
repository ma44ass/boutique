#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/3abafda4006cfcb65a0f5110c5a56ac8811c17b4645b9311ae0d0b1de2e60a09/contract';
import endContract from '../../snapshots/3abafda4006cfcb65a0f5110c5a56ac8811c17b4645b9311ae0d0b1de2e60a09/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, lit, primaryKey } from '@prisma/orm-postgres/migration';

export default class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createSchema({ schema: 'public' }),
      this.createTable({
        schema: 'public',
        table: 'Categorie',
        columns: [
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('nom', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'Produit',
        columns: [
          col('categorieId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('nom', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('prix', 'float8', { notNull: true, codecRef: { codecId: 'pg/float8@1' } }),
          col('stock', 'int4', {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: 'pg/int4@1' },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Categorie',
        constraint: 'Categorie_nom_key',
        columns: ['nom'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Produit',
        index: 'Produit_categorieId_idx_38c6b973',
        columns: ['categorieId'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Produit',
        foreignKey: {
          name: 'Produit_categorieId_fkey',
          columns: ['categorieId'],
          references: { schema: 'public', table: 'Categorie', columns: ['id'] },
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
