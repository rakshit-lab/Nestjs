import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialMigration1758194513177 implements MigrationInterface {
    name = 'InitialMigration1758194513177'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" ADD "bio" character varying`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        // await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "bio"`);
    }

}
