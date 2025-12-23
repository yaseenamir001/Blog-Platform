import "dotenv/config";
import { MigrationInterface, QueryRunner } from "typeorm";
import bcrypt from "bcryptjs";

export class CreateSuperAdmin1766482590306 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    console.log("RUNNING SUPER ADMIN MIGRATION");

    const email = process.env.SUPERADMIN_EMAIL;
    const passwordPlain = process.env.SUPERADMIN_PASSWORD;

    if (!email || !passwordPlain) {
      throw new Error(
        "SUPERADMIN_EMAIL and SUPERADMIN_PASSWORD must be set in .env"
      );
    }

    const existing = await queryRunner.query(
      `SELECT id FROM "user" WHERE email = $1`,
      [email]
    );

    if (existing.length > 0) return;

    const hashedPassword = await bcrypt.hash(passwordPlain, 10);

    await queryRunner.query(
      `INSERT INTO "user" (name, email, password, role)
       VALUES ($1, $2, $3, 'admin')`,
      ["Super Admin", email, hashedPassword]
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DELETE FROM "user" WHERE email = $1`, [
      process.env.SUPERADMIN_EMAIL,
    ]);
  }
}
