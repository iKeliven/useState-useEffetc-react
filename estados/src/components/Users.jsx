import { useState, useEffect } from "react";


export default function Users() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true)
    useEffect(() => {
        //simular uma conexão com api
        //usar um timeout para aparecer o carregando...
        setTimeout(() => {
            const fakeUsers = [
                { id: 1, nome: "Ana" },
                { id: 2, nome: "Bruno" },
                { id: 3, nome: "Carlos" },
                { id: 4, nome: "Daiana" },
            ]
            setUsers(fakeUsers)
            setLoading(false)
        }, 2000) //2 segundos vai aparecer meus usuarios fakes
    })
    return (
        <div>
            <h1>Lista de usuários</h1>

            {loading? (
                <p>Carregando dados... 🚗</p>
            ) : (
               <ul>
                   {users.map((user) => (
                       <li key={user.id}>{user.nome}</li>
                   ))}
               </ul> 
            )}
        </div>
    )
}