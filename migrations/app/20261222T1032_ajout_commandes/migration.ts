#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/1ebd84ad9c92dbb995ca4de4b7cc27b252b851a3149adee6d24c9369e5269e20/contract';
import endContract from '../../snapshots/1ebd84ad9c92dbb995ca4de4b7cc27b252b851a3149adee6d24c9369e5269e20/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/3abafda4006cfcb65a0f5110c5a56ac8811c17b4645b9311ae0d0b1de2e60a09/contract';
import startContract from '../../snapshots/3abafda4006cfcb65a0f5110c5a56ac8811c17b4645b9311ae0d0b1de2e60a09/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  col,
  fn,
  lit,
  primaryKey,
  sql,
} from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        schema: 'public',
        table: 'Client',
        columns: [
          col('email', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('nom', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'Commande',
        columns: [
          col('clientId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('date', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('statut', 'text', {
            notNull: true,
            default: lit('en_attente'),
            codecRef: { codecId: 'pg/text@1' },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'LigneCommande',
        columns: [
          col('commandeId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('produitId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('quantite', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Client',
        constraint: 'Client_email_key',
        columns: ['email'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'LigneCommande',
        constraint: 'LigneCommande_commandeId_produitId_key',
        columns: ['commandeId', 'produitId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Commande',
        index: 'Commande_clientId_idx_153a9a49',
        columns: ['clientId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'LigneCommande',
        index: 'LigneCommande_commandeId_idx_86b6e0ba',
        columns: ['commandeId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'LigneCommande',
        index: 'LigneCommande_produitId_idx_7473fd31',
        columns: ['produitId'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Commande',
        foreignKey: {
          name: 'Commande_clientId_fkey',
          columns: ['clientId'],
          references: { schema: 'public', table: 'Client', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'LigneCommande',
        foreignKey: {
          name: 'LigneCommande_commandeId_fkey',
          columns: ['commandeId'],
          references: { schema: 'public', table: 'Commande', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'LigneCommande',
        foreignKey: {
          name: 'LigneCommande_produitId_fkey',
          columns: ['produitId'],
          references: { schema: 'public', table: 'Produit', columns: ['id'] },
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
