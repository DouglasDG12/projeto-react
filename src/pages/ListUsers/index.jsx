import api from '../../services/api'
import { useEffect, useState } from 'react'


import { useNavigate } from 'react-router'
import Button from '../../components/Button'
import TopBackground from '../../components/Button/TopBackground'
import { Container, Title, ContainerUsers, CardUser, TrashIcon, AvatarUser } from './styles'
import Trash from '../../assets/trash.svg'

function ListUsers() {

    const navigate = useNavigate()

    const [users, setUsers] = useState([])

    useEffect(() => {
        async function getUsers() {
            const { data } = await api.get('/usuarios')

            setUsers(data)
        }
        getUsers()
    }, [])

    async function deleteUser(id) {
        await api.delete(`/usuarios/${id}`)
        setUsers(users.filter(user => user.id !== id))
    }


    return (

        <Container>
            <TopBackground />

            <Title>Listagem de Usuários</Title>

            <ContainerUsers>

                {users.map(user => (
                    <CardUser key={user.id}>
                        <AvatarUser src={`https://api.dicebear.com/9.x/adventurer/svg?seed=${user.id}`} alt={`Avatar de ${user.name}`}/>
                        <div >
                            <h3>{user.name}</h3>
                            <p>{user.age}</p>
                            <p>{user.email}</p>
                            
                        </div>
                        <TrashIcon src={Trash} alt='icone-lixo' onClick={() => deleteUser(user.id)}/>
                    </CardUser>
                ))}

            </ContainerUsers>

            <Button type="button" onClick={() => navigate(-1)}>Voltar</Button>
        </Container>


    )
}

export default ListUsers