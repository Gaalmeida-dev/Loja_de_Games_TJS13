import { Injectable } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { UsuarioService } from "../../usuario/services/usuario.service";
import { Bcrypt } from "../helpers/bcrypt";

@Injectable()
export class AuthService {
    constructor(
        private usuarioService: UsuarioService,
        private jwtService: JwtService,
        private bcrypt: Bcrypt
    ) { }

    async validateUser(username: string, password: string): Promise<any> {
        const buscaUsuario = await this.usuarioService.findByUsuario(username);

        if (!buscaUsuario)
            return null;

        const match = await this.bcrypt.compararSenhas(password, buscaUsuario.senha);

        if (!match)
            return null;

        return buscaUsuario;
    }

    async login(usuarioLogin: any) {
        const payload = {
            sub: usuarioLogin.id,
            username: usuarioLogin.usuario
        };

        return {
            id: usuarioLogin.id,
            nome: usuarioLogin.nome,
            usuario: usuarioLogin.usuario,
            foto: usuarioLogin.foto,
            token: `Bearer ${this.jwtService.sign(payload)}`,
        };
    }
}