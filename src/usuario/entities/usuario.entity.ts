import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Produto } from "../../produto/entities/produto.entity";

@Entity({ name: "tb_usuarios" })
export class Usuario {

    @PrimaryGeneratedColumn()
    id: number;

    @Column({ length: 255, nullable: false })
    nome: string;

    @Column({ length: 255, nullable: false })
    usuario: string;

    @Column({ length: 255, nullable: false })
    senha: string;

    @Column({ length: 5000, nullable: true })
    foto: string;

    @OneToMany(() => Produto, (produto) => produto.usuario)
    produto: Produto[];
}