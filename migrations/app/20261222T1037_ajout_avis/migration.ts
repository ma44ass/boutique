#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/1ebd84ad9c92dbb995ca4de4b7cc27b252b851a3149adee6d24c9369e5269e20/contract';
import startContract from '../../snapshots/1ebd84ad9c92dbb995ca4de4b7cc27b252b851a3149adee6d24c9369e5269e20/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/a3cccdb071e62077ef80a6ba094b37d87a85f54abd9928f283b1cfa634934248/contract';
import endContract from '../../snapshots/a3cccdb071e62077ef80a6ba094b37d87a85f54abd9928f283b1cfa634934248/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, primaryKey } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        schema: 'public',
        table: 'Avis',
        columns: [
          col('clientId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('note', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('produitId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('texte', 'text', { codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Avis',
        index: 'Avis_clientId_idx_153a9a49',
        columns: ['clientId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Avis',
        index: 'Avis_produitId_idx_7473fd31',
        columns: ['produitId'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Avis',
        foreignKey: {
          name: 'Avis_clientId_fkey',
          columns: ['clientId'],
          references: { schema: 'public', table: 'Client', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Avis',
        foreignKey: {
          name: 'Avis_produitId_fkey',
          columns: ['produitId'],
          references: { schema: 'public', table: 'Produit', columns: ['id'] },
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
