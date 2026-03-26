import { useState } from "react"

export default function Form() {
    const [nome, setNome] = useState("")
    const [email, setEmail] = useState("")

    return (
        <div>
            <h1>Formulário</h1>

            <form action="">
                <div>
                    <input
                        type="text"
                        placeholder="Digite o seu nome"
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                    />
                </div>
                <div>
                    <input
                        type="email"
                        placeholder="Digite o seu e-mail"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>
                <div>
                    <h3>Dados digitados</h3>
                    <p>Nome: {nome}</p>
                    <p>E-mail: {email}</p>
                </div>
            </form>
        </div>
    )
}